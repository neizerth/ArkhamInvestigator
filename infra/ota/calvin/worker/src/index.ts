import { handleAsset } from "./assets";
import { handleManifest } from "./manifest";
import type { Env } from "./types";

const corsHeaders = {
	"access-control-allow-origin": "*",
	"access-control-allow-methods": "GET, HEAD, OPTIONS",
	"access-control-allow-headers": "*",
};

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		if (request.method === "OPTIONS") {
			return new Response(null, { status: 204, headers: corsHeaders });
		}

		const url = new URL(request.url);

		if (url.pathname === "/health" || url.pathname === "/healthz") {
			return Response.json({
				ok: true,
				origin: env.ORIGIN_NAME,
				channel: env.DEFAULT_CHANNEL,
				runtime: env.DEFAULT_RUNTIME,
			});
		}

		// Expo Updates clients hit the configured update URL root for manifests.
		if (
			url.pathname === "/" ||
			url.pathname === "/manifest" ||
			url.pathname === "/api/manifest"
		) {
			const response = await handleManifest(request, env);
			for (const [key, value] of Object.entries(corsHeaders)) {
				response.headers.set(key, value);
			}
			return response;
		}

		if (url.pathname.startsWith("/assets/")) {
			const response = await handleAsset(request, env, url.pathname);
			for (const [key, value] of Object.entries(corsHeaders)) {
				response.headers.set(key, value);
			}
			return response;
		}

		return Response.json(
			{
				error: "Not found",
				hint: "Use GET / for manifests or GET /assets/... for update assets.",
			},
			{ status: 404, headers: corsHeaders },
		);
	},
} satisfies ExportedHandler<Env>;
