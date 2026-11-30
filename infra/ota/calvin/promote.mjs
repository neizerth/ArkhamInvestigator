#!/usr/bin/env node
/**
 * Point calvin latest.json at an update (or rollback-to-embedded).
 *
 *   node infra/ota/calvin/promote.mjs \
 *     --update-id <uuid> --channel production --runtime 55.0.0 --platform android
 *
 *   node infra/ota/calvin/promote.mjs \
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

const client = new S3Client({
	region: "auto",
	endpoint: process.env.CF_R2_ENDPOINT,
	forcePathStyle: true,
	credentials: {
		accessKeyId: process.env.CF_R2_ACCESS_KEY_ID,
		secretAccessKey: process.env.CF_R2_SECRET_ACCESS_KEY,
	},
});

const result = await promotePointer({
	client,
	bucket: process.env.CF_R2_BUCKET || "ota-calvin",
	channel: args.channel,
	runtime: args.runtime,
	platform: args.platform,
	type,
	updateId: args["update-id"],
});

console.log(JSON.stringify({ origin: "calvin", ...result }, null, 2));
