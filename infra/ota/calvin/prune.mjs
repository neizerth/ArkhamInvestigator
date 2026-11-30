#!/usr/bin/env node
/**
 * Prune old updates from Cloudflare R2 (calvin).
 *
 *   node infra/ota/calvin/prune.mjs --keep 2
 *   node infra/ota/calvin/prune.mjs --keep 2 --execute
 */
import { S3Client } from "@aws-sdk/client-s3";
import { parseArgs } from "../scripts/publishExport.mjs";
import { pruneUpdates } from "../scripts/pruneUpdates.mjs";

const args = parseArgs();
const keep = Number(args.keep ?? 2);
const execute = args.execute === "true";

if (!process.env.CF_R2_ENDPOINT || !process.env.CF_R2_ACCESS_KEY_ID) {
	console.error("Missing CF_R2_ENDPOINT / CF_R2_ACCESS_KEY_ID / CF_R2_SECRET_ACCESS_KEY");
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

const result = await pruneUpdates({
	client,
	bucket: process.env.CF_R2_BUCKET || "ota-calvin",
	origin: "calvin",
	keep,
	execute,
});

console.log(JSON.stringify(result, null, 2));
