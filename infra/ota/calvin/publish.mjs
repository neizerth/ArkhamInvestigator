#!/usr/bin/env node
/**
 * Publish an Expo export directory to Cloudflare R2 (calvin).
 *
 * Usage:
 *   node infra/ota/calvin/publish.mjs \
 *     --dir ./dist/ota-export \
 *     --channel production \
 *     --runtime 55.0.0 \
 *     --platform android \
 *     --promote
 *
 * Env:
 *   CF_R2_ACCESS_KEY_ID / CF_R2_SECRET_ACCESS_KEY
 *   CF_R2_BUCKET=ota-calvin
 *   CF_R2_ENDPOINT=https://<accountid>.r2.cloudflarestorage.com
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { S3Client } from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";
import {
	parseArgs,
	publishExport,
	requirePublishArgs,
} from "../scripts/publishExport.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../../..");
const args = parseArgs();

try {
	requirePublishArgs(args);
} catch (e) {
	console.error(e.message);
	process.exit(1);
}

const client = new S3Client({
	region: "auto",
	endpoint: process.env.CF_R2_ENDPOINT,
	forcePathStyle: true,
	credentials: {
		accessKeyId: process.env.CF_R2_ACCESS_KEY_ID,
		secretAccessKey: process.env.CF_R2_SECRET_ACCESS_KEY,
	},
});

const result = await publishExport({
	client,
	bucket: process.env.CF_R2_BUCKET || "ota-calvin",
	sourceDir: path.resolve(root, args.dir),
	platform: args.platform,
	channel: args.channel,
	runtime: args.runtime,
	updateId: args["update-id"] || randomUUID(),
	promote: args.promote === "true",
	originPublish: "infra/ota/calvin/publish.mjs",
});

if (!result.promoted) {
	console.log(
		`Skipping promote. To activate later:\n  node infra/ota/calvin/promote.mjs --update-id ${result.updateId} --channel ${args.channel} --runtime ${args.runtime} --platform ${args.platform}`,
	);
}

console.log(JSON.stringify({ origin: "calvin", ...result }, null, 2));
