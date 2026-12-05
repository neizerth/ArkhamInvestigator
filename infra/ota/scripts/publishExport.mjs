/**
 * Shared: upload dist/ota-export/<platform> to an S3-compatible bucket.
 */
import { createHash, randomUUID } from "node:crypto";
import { createReadStream, existsSync, promises as fs } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PutObjectCommand } from "@aws-sdk/client-s3";

const require = createRequire(import.meta.url);
const repoRoot = path.resolve(
	path.dirname(fileURLToPath(import.meta.url)),
	"../../..",
);

/** Public app config. Without extra.expoClient, Constants.expoConfig is null on the OTA launch. */
function loadExpoClient() {
	const { getConfig } = require("@expo/config");
	const { exp } = getConfig(repoRoot, {
		skipSDKVersionRequirement: true,
		skipPlugins: true,
		isPublicConfig: true,
	});
	const expoClient = JSON.parse(JSON.stringify(exp));
	if (
		typeof expoClient?.version !== "string" ||
		expoClient.version.length === 0
	) {
		throw new Error(
			"Refusing to publish an OTA without expoClient.version. Constants.expoConfig would be null after install.",
		);
	}
	console.log(
		`expoClient version=${expoClient.version} scheme=${expoClient.scheme ?? ""}`,
	);
	return expoClient;
}

export function parseArgs(argv = process.argv.slice(2)) {
	return Object.fromEntries(
		argv.reduce((acc, cur, idx, arr) => {
			if (cur.startsWith("--")) {
				const key = cur.slice(2);
				const next = arr[idx + 1];
				acc.push([key, next && !next.startsWith("--") ? next : "true"]);
			}
			return acc;
		}, []),
	);
}

export function requirePublishArgs(args) {
	for (const key of ["dir", "channel", "runtime", "platform"]) {
		if (!args[key]) {
			throw new Error(`Missing --${key}`);
		}
	}
	if (!["ios", "android"].includes(args.platform)) {
		throw new Error('--platform must be "ios" or "android"');
	}
}

async function sha256Base64Url(filePath) {
	const hash = createHash("sha256");
	const stream = createReadStream(filePath);
	for await (const chunk of stream) {
		hash.update(chunk);
	}
	return hash.digest("base64url");
}

/** Hermes bytecode magic: c6 1f bc 03 */
async function isHermesBytecode(filePath) {
	const fd = await fs.open(filePath, "r");
	try {
		const buf = Buffer.alloc(4);
		await fd.read(buf, 0, 4, 0);
		return (
			buf[0] === 0xc6 && buf[1] === 0x1f && buf[2] === 0xbc && buf[3] === 0x03
		);
	} finally {
		await fd.close();
	}
}

/**
 * Resolve launch bundle from either:
 * - dist/ota-export/<platform>/bundle.js|.hbc  (normalized layout)
 * - dist/ota-export/metadata.json (raw `expo export` output)
 */
async function resolveLaunchBundle(sourceDir, platform) {
	const platformDir = path.join(sourceDir, platform);
	const candidates = [
		path.join(platformDir, "bundle.hbc"),
		path.join(platformDir, "bundle.js"),
		path.join(platformDir, "index.hbc"),
		path.join(platformDir, "index.js"),
	];
	for (const p of candidates) {
		if (existsSync(p)) return { bundlePath: p, platformDir };
	}
	if (existsSync(platformDir)) {
		const names = await fs.readdir(platformDir);
		const hit = names.find(
			(name) => name.endsWith(".hbc") || name.endsWith(".js"),
		);
		if (hit) {
			return { bundlePath: path.join(platformDir, hit), platformDir };
		}
	}

	const metaPath = path.join(sourceDir, "metadata.json");
	if (existsSync(metaPath)) {
		const meta = JSON.parse(await fs.readFile(metaPath, "utf8"));
		const rel = meta?.fileMetadata?.[platform]?.bundle;
		if (rel) {
			const bundlePath = path.join(sourceDir, rel);
			if (existsSync(bundlePath)) {
				return { bundlePath, platformDir: null, meta };
			}
		}
	}

	throw new Error(
		`Launch bundle not found for ${platform} under ${sourceDir}. Run expo export then publish.`,
	);
}

/**
 * @param {object} opts
 * @param {import('@aws-sdk/client-s3').S3Client} opts.client
 * @param {string} opts.bucket
 * @param {string} opts.sourceDir absolute path to ota-export root
 * @param {string} opts.platform
 * @param {string} opts.channel
 * @param {string} opts.runtime
 * @param {string} [opts.updateId]
 * @param {boolean} [opts.promote]
 * @param {string} opts.originPublish label for manifest.extra
 * @param {Record<string, string>} [opts.putExtra] extra PutObject fields (e.g. ACL)
 */
export async function publishExport({
	client,
	bucket,
	sourceDir,
	platform,
	channel,
	runtime,
	updateId = randomUUID(),
	promote = false,
	originPublish,
	putExtra = {},
}) {
	if (!existsSync(sourceDir)) {
		throw new Error(`Source dir not found: ${sourceDir}`);
	}

	const putFile = async (key, filePath, contentType) => {
		const body = await fs.readFile(filePath);
		await client.send(
			new PutObjectCommand({
				Bucket: bucket,
				Key: key,
				Body: body,
				ContentType: contentType,
				...putExtra,
			}),
		);
		console.log(`uploaded s3://${bucket}/${key}`);
	};

	const putJson = async (key, value) => {
		await client.send(
			new PutObjectCommand({
				Bucket: bucket,
				Key: key,
				Body: JSON.stringify(value, null, 2),
				ContentType: "application/json",
				...putExtra,
			}),
		);
		console.log(`uploaded s3://${bucket}/${key}`);
	};

	const createdAt = new Date().toISOString();
	const resolved = await resolveLaunchBundle(sourceDir, platform);
	const { bundlePath, meta } = resolved;

	const hermes = await isHermesBytecode(bundlePath);
	// Keep Hermes as .hbc — renaming to .js caused iOS ErrorRecovery crashes after download.
	const launchExt = hermes ? "hbc" : "js";
	const launchKey = `updates/${updateId}/${platform}/bundle.${launchExt}`;
	const launchHash = await sha256Base64Url(bundlePath);
	const launchContentType = "application/javascript";
	console.log(
		`launch bundle: ${bundlePath} hermes=${hermes} -> s3://${bucket}/${launchKey}`,
	);
	await putFile(launchKey, bundlePath, launchContentType);

	const assets = [];
	const pushAsset = async (filePath, keyName, fileExtension) => {
		const assetKey = `updates/${updateId}/${platform}/assets/${keyName}`;
		const hash = await sha256Base64Url(filePath);
		await putFile(assetKey, filePath, "application/octet-stream");
		assets.push({
			key: keyName,
			contentType: "application/octet-stream",
			urlPath: `/assets/${assetKey}`,
			hash,
			fileExtension: fileExtension || undefined,
		});
	};

	const assetsDir = resolved.platformDir
		? path.join(resolved.platformDir, "assets")
		: null;
	if (assetsDir && existsSync(assetsDir)) {
		for (const name of await fs.readdir(assetsDir)) {
			const filePath = path.join(assetsDir, name);
			const stat = await fs.stat(filePath);
			if (!stat.isFile()) continue;
			const ext = path.extname(name).replace(".", "") || undefined;
			await pushAsset(filePath, name, ext);
		}
	} else if (meta?.fileMetadata?.[platform]?.assets) {
		for (const asset of meta.fileMetadata[platform].assets) {
			const filePath = path.join(sourceDir, asset.path);
			if (!existsSync(filePath)) {
				throw new Error(`Missing asset from metadata: ${asset.path}`);
			}
			const base = path.basename(asset.path);
			const ext = asset.ext || undefined;
			const keyName =
				ext && !base.endsWith(`.${ext}`) ? `${base}.${ext}` : base;
			await pushAsset(filePath, keyName, ext);
		}
	}

	const manifest = {
		id: updateId,
		createdAt,
		runtimeVersion: runtime,
		launchAsset: {
			key: "bundle",
			contentType: launchContentType,
			urlPath: `/assets/${launchKey}`,
			hash: launchHash,
			fileExtension: `.${launchExt}`,
		},
		assets,
		metadata: {},
		extra: {
			channel,
			originPublish,
			hermes,
			expoClient: loadExpoClient(),
		},
	};

	await putJson(`updates/${updateId}/manifest.json`, manifest);

	const pointer = {
		updateId,
		createdAt,
		runtimeVersion: runtime,
		channel,
		platform,
		type: "update",
	};
	const pointerKey = `manifests/${channel}/${runtime}/${platform}/latest.json`;
	if (promote) {
		await putJson(pointerKey, pointer);
	}

	return {
		ok: true,
		bucket,
		updateId,
		promoted: promote,
		pointerKey: promote ? pointerKey : null,
	};
}
