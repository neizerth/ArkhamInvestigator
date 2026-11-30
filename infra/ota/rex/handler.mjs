/**
 * HTTP handler for ota-rex (S3-compatible origin).
 * Same Expo Updates protocol surface as infra/ota/calvin/worker.
 *
 * Provider is chosen only via env (REX_S3_*). Current deploy target can be
 * Yandex, Selectel, MinIO, etc. — no provider-specific code here.
 */
import {
	GetObjectCommand,
	S3Client,
} from "@aws-sdk/client-s3";

const DEFAULT_CHANNEL = process.env.DEFAULT_CHANNEL || "production";
const DEFAULT_RUNTIME = process.env.DEFAULT_RUNTIME || "55.0.0";
const ORIGIN_NAME = process.env.ORIGIN_NAME || "rex";
const BUCKET = process.env.REX_S3_BUCKET || "ota-rex";
/** Public HTTPS base for objects (no trailing slash), e.g. https://storage.yandexcloud.net/ota-rex */
const PUBLIC_BASE = (process.env.REX_S3_PUBLIC_BASE || "").replace(/\/$/, "");

const endpoint = process.env.REX_S3_ENDPOINT;
const accessKeyId = process.env.REX_S3_ACCESS_KEY_ID;
const secretAccessKey = process.env.REX_S3_SECRET_ACCESS_KEY;

if (!endpoint || !accessKeyId || !secretAccessKey) {
	throw new Error(
		"Missing REX_S3_ENDPOINT / REX_S3_ACCESS_KEY_ID / REX_S3_SECRET_ACCESS_KEY",
	);
}

const s3 = new S3Client({
	region: process.env.REX_S3_REGION || "auto",
	endpoint,
	forcePathStyle: process.env.REX_S3_FORCE_PATH_STYLE !== "false",
	credentials: { accessKeyId, secretAccessKey },
});

const cors = {
	"access-control-allow-origin": "*",
	"access-control-allow-methods": "GET, HEAD, OPTIONS",
	"access-control-allow-headers": "*",
};

const latestPointerKey = (channel, runtime, platform) =>
	`manifests/${channel}/${runtime}/${platform}/latest.json`;

const updateManifestKey = (updateId) => `updates/${updateId}/manifest.json`;

const header = (headers, name) => {
	if (!headers) return undefined;
	const want = name.toLowerCase();
	const direct = headers[name] ?? headers[want];
	if (direct !== undefined) {
		return Array.isArray(direct) ? direct[0] : direct;
	}
	for (const [key, value] of Object.entries(headers)) {
		if (key.toLowerCase() === want) {
			return Array.isArray(value) ? value[0] : value;
		}
	}
	return undefined;
};

/** Expo / YC may put values in headers, multiValueHeaders, or OpenAPI parameters. */
const requestHeader = (event, name) =>
	header(event.headers, name) ||
	header(event.multiValueHeaders, name) ||
	header(event.parameters, name) ||
	header(event.params, name);

async function readJson(key) {
	try {
		const obj = await s3.send(
			new GetObjectCommand({ Bucket: BUCKET, Key: key }),
		);
		const text = await obj.Body.transformToString();
		return JSON.parse(text);
	} catch (error) {
		if (error?.$metadata?.httpStatusCode === 404 || error?.name === "NoSuchKey") {
			return null;
		}
		throw error;
	}
}

async function readObject(key) {
	try {
		return await s3.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
	} catch (error) {
		if (error?.$metadata?.httpStatusCode === 404 || error?.name === "NoSuchKey") {
			return null;
		}
		throw error;
	}
}

function json(statusCode, body, extraHeaders = {}) {
	return {
		statusCode,
		headers: {
			"content-type": "application/json",
			...cors,
			...extraHeaders,
		},
		body: JSON.stringify(body),
	};
}

function objectKeyFromUrlPath(urlPath) {
	const path = urlPath.startsWith("/") ? urlPath.slice(1) : urlPath;
	return path.startsWith("assets/") ? path.slice("assets/".length) : path;
}

function absoluteAssetUrl(origin, urlPath) {
	// Prefer public bucket for large launch/assets (Cloud Functions body limits).
	if (PUBLIC_BASE) {
		return `${PUBLIC_BASE}/${objectKeyFromUrlPath(urlPath)}`;
	}
	return `${origin.replace(/\/$/, "")}${urlPath.startsWith("/") ? urlPath : `/${urlPath}`}`;
}

function toProtocolManifest(origin, stored) {
	return {
		id: stored.id,
		createdAt: stored.createdAt,
		runtimeVersion: stored.runtimeVersion,
		metadata: stored.metadata ?? {},
		extra: stored.extra ?? {},
		launchAsset: {
			key: stored.launchAsset.key,
			contentType: stored.launchAsset.contentType,
			url: absoluteAssetUrl(origin, stored.launchAsset.urlPath),
			hash: stored.launchAsset.hash,
			fileExtension: stored.launchAsset.fileExtension,
		},
		assets: (stored.assets || []).map((asset) => ({
			key: asset.key,
			contentType: asset.contentType,
			url: absoluteAssetUrl(origin, asset.urlPath),
			hash: asset.hash,
			fileExtension: asset.fileExtension,
		})),
	};
}

function rollbackDirective(commitTime) {
	const boundary = `boundary-${crypto.randomUUID()}`;
	const directive = JSON.stringify({
		type: "rollBackToEmbedded",
		parameters: { commitTime },
	});
	const body = [
		`--${boundary}`,
		'Content-Disposition: form-data; name="directive"',
		"Content-Type: application/json; charset=utf-8",
		"",
		directive,
		`--${boundary}--`,
		"",
	].join("\r\n");

	return {
		statusCode: 200,
		headers: {
			...cors,
			"expo-protocol-version": "1",
			"expo-sfv-version": "0",
			"cache-control": "private, max-age=0",
			"content-type": `multipart/mixed; boundary=${boundary}`,
		},
		body,
	};
}

async function handleManifest(event, origin) {
	const query = event.queryStringParameters || {};
	const platform =
		requestHeader(event, "expo-platform") || query.platform || undefined;
	if (platform !== "ios" && platform !== "android") {
		return json(400, {
			error: 'Unsupported platform. Expected "ios" or "android".',
		});
	}

	const runtimeVersion =
		requestHeader(event, "expo-runtime-version") ||
		query["runtime-version"] ||
		DEFAULT_RUNTIME;
	const channel =
		requestHeader(event, "expo-channel-name") || DEFAULT_CHANNEL;

	const pointer = await readJson(
		latestPointerKey(channel, runtimeVersion, platform),
	);
	if (!pointer) {
		return json(404, {
			error: `No update for channel=${channel} runtime=${runtimeVersion} platform=${platform}`,
		});
	}

	if (pointer.type === "rollback") {
		return rollbackDirective(pointer.createdAt);
	}

	const currentUpdateId = requestHeader(event, "expo-current-update-id");
	if (currentUpdateId && currentUpdateId === pointer.updateId) {
		return {
			statusCode: 204,
			headers: {
				...cors,
				"expo-protocol-version": "1",
				"cache-control": "private, max-age=0",
			},
			body: "",
		};
	}

	const stored = await readJson(updateManifestKey(pointer.updateId));
	if (!stored) {
		return json(404, {
			error: `Missing manifest for updateId=${pointer.updateId}`,
		});
	}

	return {
		statusCode: 200,
		headers: {
			...cors,
			"expo-protocol-version": "1",
			"expo-sfv-version": "0",
			"cache-control": "private, max-age=0",
			"content-type": "application/expo+json",
		},
		body: JSON.stringify(toProtocolManifest(origin, stored)),
	};
}

async function handleAsset(pathname) {
	const key = pathname.replace(/^\/assets\//, "");
	if (!key || key.includes("..")) {
		return json(400, { error: "Invalid asset path." });
	}

	if (PUBLIC_BASE) {
		return {
			statusCode: 302,
			headers: {
				...cors,
				location: `${PUBLIC_BASE}/${key}`,
				"cache-control": "public, max-age=300",
			},
			body: "",
		};
	}

	const object = await readObject(key);
	if (!object) {
		return json(404, { error: `Asset not found: ${key}` });
	}

	const bytes = Buffer.from(await object.Body.transformToByteArray());
	const contentType =
		object.ContentType ||
		(key.endsWith(".js") || key.endsWith(".hbc")
			? "application/javascript"
			: "application/octet-stream");

	return {
		statusCode: 200,
		isBase64Encoded: true,
		headers: {
			...cors,
			"content-type": contentType,
			"cache-control": "public, max-age=31536000, immutable",
			etag: object.ETag,
		},
		body: bytes.toString("base64"),
	};
}

function requestPath(event) {
	const raw =
		event.path ||
		event.url ||
		event.rawPath ||
		event.requestContext?.http?.path ||
		"/";
	try {
		if (typeof raw === "string" && raw.startsWith("http")) {
			return new URL(raw).pathname || "/";
		}
	} catch {
		/* ignore */
	}
	return String(raw).split("?")[0] || "/";
}

export async function handler(event = {}) {
	const method = (
		event.httpMethod ||
		event.requestContext?.http?.method ||
		event.requestContext?.httpMethod ||
		"GET"
	).toUpperCase();
	if (method === "OPTIONS") {
		return { statusCode: 204, headers: cors, body: "" };
	}

	const path = requestPath(event);
	const host =
		header(event.headers, "host") ||
		header(event.headers, "Host") ||
		"ota-rex.ahlcg.org";
	const origin = `https://${host}`;

	if (path === "/health" || path === "/healthz") {
		return json(200, {
			ok: true,
			origin: ORIGIN_NAME,
			channel: DEFAULT_CHANNEL,
			runtime: DEFAULT_RUNTIME,
		});
	}

	if (path === "/" || path === "/manifest" || path === "/api/manifest") {
		if (method !== "GET" && method !== "HEAD") {
			return json(405, { error: "Expected GET." });
		}
		return handleManifest(event, origin);
	}

	if (path.startsWith("/assets/")) {
		if (method !== "GET" && method !== "HEAD") {
			return json(405, { error: "Expected GET." });
		}
		return handleAsset(path);
	}

	return json(404, {
		error: "Not found",
		hint: "Use GET / for manifests or GET /assets/... for update assets.",
	});
}
