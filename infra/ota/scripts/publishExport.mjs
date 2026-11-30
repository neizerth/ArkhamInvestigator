/**
 * Shared: upload dist/ota-export/<platform> to an S3-compatible bucket.
 */
import { createHash, randomUUID } from "node:crypto";
import { createReadStream, existsSync, promises as fs } from "node:fs";
import path from "node:path";
import { PutObjectCommand } from "@aws-sdk/client-s3";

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
	const platformDir = path.join(sourceDir, platform);

	let bundlePath = [
		path.join(platformDir, "bundle.js"),
		path.join(platformDir, "index.js"),
	].find((p) => existsSync(p));

	if (!bundlePath && existsSync(platformDir)) {
		const js = (await fs.readdir(platformDir)).find((name) =>
			name.endsWith(".js"),
		);
		if (js) bundlePath = path.join(platformDir, js);
	}
	if (!bundlePath || !existsSync(bundlePath)) {
		throw new Error(
			`Launch bundle not found under ${platformDir}. Expected bundle.js`,
		);
	}

	const launchKey = `updates/${updateId}/${platform}/bundle.js`;
	const launchHash = await sha256Base64Url(bundlePath);
	await putFile(launchKey, bundlePath, "application/javascript");

	const assetsDir = path.join(platformDir, "assets");
	const assets = [];
	if (existsSync(assetsDir)) {
		for (const name of await fs.readdir(assetsDir)) {
			const filePath = path.join(assetsDir, name);
			const stat = await fs.stat(filePath);
			if (!stat.isFile()) continue;
			const assetKey = `updates/${updateId}/${platform}/assets/${name}`;
			const hash = await sha256Base64Url(filePath);
			const ext = path.extname(name).replace(".", "") || undefined;
			await putFile(assetKey, filePath, "application/octet-stream");
			assets.push({
				key: name,
				contentType: "application/octet-stream",
				urlPath: `/assets/${assetKey}`,
				hash,
				fileExtension: ext,
			});
		}
	}

	const manifest = {
		id: updateId,
		createdAt,
		runtimeVersion: runtime,
		launchAsset: {
			key: "bundle",
			contentType: "application/javascript",
			urlPath: `/assets/${launchKey}`,
			hash: launchHash,
		},
		assets,
		metadata: {},
		extra: {
			channel,
			originPublish,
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
