/**
 * Shared: write manifests/<channel>/<runtime>/<platform>/latest.json
 */
import { randomUUID } from "node:crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { parseArgs } from "./publishExport.mjs";

export { parseArgs };

export function requirePromoteArgs(args) {
	for (const key of ["channel", "runtime", "platform"]) {
		if (!args[key]) {
			throw new Error(`Missing --${key}`);
		}
	}
	if (!["ios", "android"].includes(args.platform)) {
		throw new Error('--platform must be "ios" or "android"');
	}
	const type = args.type === "rollback" ? "rollback" : "update";
	if (type === "update" && !args["update-id"]) {
		throw new Error("Missing --update-id for type=update");
	}
	return type;
}

/**
 * @param {object} opts
 * @param {import('@aws-sdk/client-s3').S3Client} opts.client
 * @param {string} opts.bucket
 * @param {string} opts.channel
 * @param {string} opts.runtime
 * @param {string} opts.platform
 * @param {"update"|"rollback"} opts.type
 * @param {string} [opts.updateId]
 * @param {Record<string, string>} [opts.putExtra]
 */
export async function promotePointer({
	client,
	bucket,
	channel,
	runtime,
	platform,
	type,
	updateId,
	putExtra = {},
}) {
	const pointer = {
		updateId: updateId || (type === "rollback" ? randomUUID() : undefined),
		createdAt: new Date().toISOString(),
		runtimeVersion: runtime,
		channel,
		platform,
		type,
	};
	if (!pointer.updateId) {
		throw new Error("Missing updateId");
	}
	const key = `manifests/${channel}/${runtime}/${platform}/latest.json`;

	await client.send(
		new PutObjectCommand({
			Bucket: bucket,
			Key: key,
			Body: JSON.stringify(pointer, null, 2),
			ContentType: "application/json",
			...putExtra,
		}),
	);

	return { ok: true, bucket, key, pointer };
}
