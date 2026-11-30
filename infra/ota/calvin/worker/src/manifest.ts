import { expoJsonHeaders, getHeader, jsonHeaders } from "./headers";
import { getLatestPointer, getStoredManifest } from "./storage";
import type { Env, Platform, StoredManifest } from "./types";

const isPlatform = (value: string | undefined): value is Platform =>
	value === "ios" || value === "android";

const absoluteAssetUrl = (origin: string, urlPath: string) =>
	`${origin.replace(/\/$/, "")}${urlPath.startsWith("/") ? urlPath : `/${urlPath}`}`;

const toProtocolManifest = (
	origin: string,
	stored: StoredManifest,
) => ({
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
	assets: stored.assets.map((asset) => ({
		key: asset.key,
		contentType: asset.contentType,
		url: absoluteAssetUrl(origin, asset.urlPath),
		hash: asset.hash,
		fileExtension: asset.fileExtension,
	})),
});

const noUpdateAvailable = () =>
	new Response(null, {
		status: 204,
		headers: {
			...jsonHeaders(),
			"expo-protocol-version": "1",
		},
	});

const rollbackDirective = (commitTime: string) => {
	const boundary = `boundary-${crypto.randomUUID()}`;
	const directive = JSON.stringify({
		type: "rollBackToEmbedded",
		parameters: {
			commitTime,
		},
	});
	const body = [
		`--${boundary}`,
		"Content-Disposition: form-data; name=\"directive\"",
		"Content-Type: application/json; charset=utf-8",
		"",
		directive,
		`--${boundary}--`,
		"",
	].join("\r\n");

	return new Response(body, {
		status: 200,
		headers: {
			...jsonHeaders(),
			"content-type": `multipart/mixed; boundary=${boundary}`,
		},
	});
};

export async function handleManifest(
	request: Request,
	env: Env,
): Promise<Response> {
	if (request.method !== "GET" && request.method !== "HEAD") {
		return Response.json({ error: "Expected GET." }, { status: 405 });
	}

	const platformHeader =
		getHeader(request.headers, "expo-platform") ??
		new URL(request.url).searchParams.get("platform") ??
		undefined;
	if (!isPlatform(platformHeader)) {
		return Response.json(
			{ error: 'Unsupported platform. Expected "ios" or "android".' },
			{ status: 400 },
		);
	}

	const runtimeVersion =
		getHeader(request.headers, "expo-runtime-version") ??
		new URL(request.url).searchParams.get("runtime-version") ??
		env.DEFAULT_RUNTIME;
	if (!runtimeVersion) {
		return Response.json(
			{ error: "No runtimeVersion provided." },
			{ status: 400 },
		);
	}

	const channel =
		getHeader(request.headers, "expo-channel-name") ?? env.DEFAULT_CHANNEL;

	const pointer = await getLatestPointer(
		env,
		channel,
		runtimeVersion,
		platformHeader,
	);
	if (!pointer) {
		return Response.json(
			{
				error: `No update for channel=${channel} runtime=${runtimeVersion} platform=${platformHeader}`,
			},
			{ status: 404 },
		);
	}

	if (pointer.type === "rollback") {
		return rollbackDirective(pointer.createdAt);
	}

	const currentUpdateId = getHeader(request.headers, "expo-current-update-id");
	if (currentUpdateId && currentUpdateId === pointer.updateId) {
		return noUpdateAvailable();
	}

	const stored = await getStoredManifest(env, pointer.updateId);
	if (!stored) {
		return Response.json(
			{ error: `Missing manifest for updateId=${pointer.updateId}` },
			{ status: 404 },
		);
	}

	const origin = new URL(request.url).origin;
	const manifest = toProtocolManifest(origin, stored);

	if (request.method === "HEAD") {
		return new Response(null, {
			status: 200,
			headers: expoJsonHeaders(),
		});
	}

	return new Response(JSON.stringify(manifest), {
		status: 200,
		headers: expoJsonHeaders(),
	});
}
