#!/usr/bin/env node
/**
 * Point rex latest.json at an update (or rollback-to-embedded).
 *
 *   node infra/ota/rex/promote.mjs \
 *     --update-id <uuid> --channel production --runtime 55.0.0 --platform android
 *
 *   node infra/ota/rex/promote.mjs \
 *     --type rollback --channel production --runtime 55.0.0 --platform android
 */
import { S3Client } from "@aws-sdk/client-s3";
import {
	parseArgs,
	promotePointer,
	requirePromoteArgs,
} from "../scripts/promotePointer.mjs";

const args = parseArgs();
let type;
try {
	type = requirePromoteArgs(args);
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

const result = await promotePointer({
	client,
	bucket: process.env.REX_S3_BUCKET || "ota-rex",
	channel: args.channel,
	runtime: args.runtime,
	platform: args.platform,
	type,
	updateId: args["update-id"],
	putExtra: { ACL: "public-read" },
});

console.log(JSON.stringify({ origin: "rex", ...result }, null, 2));
