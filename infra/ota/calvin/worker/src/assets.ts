import { getObject } from "./storage";
import type { Env } from "./types";

/**
 * Asset URLs produced by the manifest handler look like:
 *   /assets/updates/<updateId>/<platform>/bundle.js
 *   /assets/updates/<updateId>/<platform>/assets/<assetKey>
 * The R2 object key is the path without the `/assets/` prefix.
 */
export async function handleAsset(
	request: Request,
	env: Env,
	pathname: string,
): Promise<Response> {
	if (request.method !== "GET" && request.method !== "HEAD") {
		return Response.json({ error: "Expected GET." }, { status: 405 });
	}

	const key = pathname.replace(/^\/assets\//, "");
	if (!key || key.includes("..")) {
		return Response.json({ error: "Invalid asset path." }, { status: 400 });
	}

	const object = await getObject(env, key);
	if (!object) {
		return Response.json({ error: `Asset not found: ${key}` }, { status: 404 });
	}

	const headers = new Headers();
	object.writeHttpMetadata(headers);
	headers.set("etag", object.httpEtag);
	headers.set("cache-control", "public, max-age=31536000, immutable");

	if (!headers.has("content-type")) {
		headers.set(
			"content-type",
			key.endsWith(".js") || key.endsWith(".hbc")
				? "application/javascript"
				: "application/octet-stream",
		);
	}

	if (request.method === "HEAD") {
		return new Response(null, { status: 200, headers });
	}

	return new Response(object.body, { status: 200, headers });
}
