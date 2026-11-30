#!/usr/bin/env node
/**
 * Publish an Expo export directory to the rex S3-compatible bucket.
 * Does not read from calvin — uploads local --dir the same way calvin does.
 *
 * Usage:
 *   node infra/ota/rex/publish.mjs \
 *     --dir ./dist/ota-export \
 *     --channel production \
 *     --runtime 55.0.0 \
 *     --platform android \
 *     --promote
 *
 * Env:
 *   REX_S3_ENDPOINT / REX_S3_REGION
 *   REX_S3_ACCESS_KEY_ID / REX_S3_SECRET_ACCESS_KEY
 *   REX_S3_BUCKET=ota-rex
 *   REX_S3_FORCE_PATH_STYLE=true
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

const endpoint = process.env.REX_S3_ENDPOINT;
const accessKeyId = process.env.REX_S3_ACCESS_KEY_ID;
const secretAccessKey = process.env.REX_S3_SECRET_ACCESS_KEY;
if (!endpoint || !accessKeyId || !secretAccessKey) {
	console.error(
		"Missing REX_S3_ENDPOINT / REX_S3_ACCESS_KEY_ID / REX_S3_SECRET_ACCESS_KEY",
	);
	process.exit(1);
}

const client = new S3Client({
	region: process.env.REX_S3_REGION || "auto",
	endpoint,
	forcePathStyle: process.env.REX_S3_FORCE_PATH_STYLE !== "false",
	credentials: { accessKeyId, secretAccessKey },
});

const result = await publishExport({
	client,
	bucket: process.env.REX_S3_BUCKET || "ota-rex",
	sourceDir: path.resolve(root, args.dir),
	platform: args.platform,
	channel: args.channel,
	runtime: args.runtime,
	updateId: args["update-id"] || randomUUID(),
	promote: args.promote === "true",
	originPublish: "infra/ota/rex/publish.mjs",
	putExtra: { ACL: "public-read" },
});

if (!result.promoted) {
	console.log(
		`Skipping promote on rex. Re-run with --promote or sync pointer separately.`,
	);
}

console.log(JSON.stringify({ origin: "rex", ...result }, null, 2));
