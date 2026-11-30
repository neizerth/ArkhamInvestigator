#!/usr/bin/env node
/**
 * Prune old updates from the rex S3-compatible bucket.
 *
 *   node infra/ota/rex/prune.mjs --keep 2
 *   node infra/ota/rex/prune.mjs --keep 2 --execute
 */
import { S3Client } from "@aws-sdk/client-s3";
import { parseArgs } from "../scripts/publishExport.mjs";
import { pruneUpdates } from "../scripts/pruneUpdates.mjs";

const args = parseArgs();
const keep = Number(args.keep ?? 2);
const execute = args.execute === "true";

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

const result = await pruneUpdates({
	client,
	bucket: process.env.REX_S3_BUCKET || "ota-rex",
	origin: "rex",
	keep,
	execute,
});

console.log(JSON.stringify(result, null, 2));
