/**
 * Shared: prune old updates/<updateId>/ trees from an S3-compatible bucket.
 *
 * Keeps:
 *   - every updateId referenced by manifests/.../latest.json
 *   - the N most recent updates (by manifest.json LastModified, --keep)
 *
 * Usage flags (via parseArgs):
 *   --keep N       default 2
 *   --execute      actually delete (otherwise dry-run)
 */
import {
	DeleteObjectsCommand,
	GetObjectCommand,
	HeadObjectCommand,
	ListObjectsV2Command,
} from "@aws-sdk/client-s3";

async function listAllKeys(client, bucket, prefix) {
	const keys = [];
	let token;
	do {
		const out = await client.send(
			new ListObjectsV2Command({
				Bucket: bucket,
				Prefix: prefix,
				ContinuationToken: token,
			}),
		);
		for (const obj of out.Contents || []) {
			if (obj.Key) keys.push({ key: obj.Key, lastModified: obj.LastModified });
		}
		token = out.IsTruncated ? out.NextContinuationToken : undefined;
	} while (token);
	return keys;
}

async function listUpdateIds(client, bucket) {
	const ids = new Set();
	let token;
	do {
		const out = await client.send(
			new ListObjectsV2Command({
				Bucket: bucket,
				Prefix: "updates/",
				Delimiter: "/",
				ContinuationToken: token,
			}),
		);
		for (const p of out.CommonPrefixes || []) {
			const match = /^updates\/([^/]+)\/$/.exec(p.Prefix || "");
			if (match) ids.add(match[1]);
		}
		token = out.IsTruncated ? out.NextContinuationToken : undefined;
	} while (token);
	return [...ids];
}

async function readJson(client, bucket, key) {
	try {
		const obj = await client.send(
			new GetObjectCommand({ Bucket: bucket, Key: key }),
		);
		const text = await obj.Body.transformToString();
		return JSON.parse(text);
	} catch (error) {
		if (
			error?.$metadata?.httpStatusCode === 404 ||
			error?.name === "NoSuchKey" ||
			error?.Code === "NoSuchKey"
		) {
			return null;
		}
		throw error;
	}
}

async function protectedUpdateIds(client, bucket) {
	const pointers = await listAllKeys(client, bucket, "manifests/");
	const ids = new Set();
	for (const { key } of pointers) {
		if (!key.endsWith("/latest.json")) continue;
		const pointer = await readJson(client, bucket, key);
		if (pointer?.type === "update" && pointer.updateId) {
			ids.add(pointer.updateId);
		}
	}
	return ids;
}

async function updateAge(client, bucket, updateId) {
	const key = `updates/${updateId}/manifest.json`;
	try {
		const obj = await client.send(
			new HeadObjectCommand({ Bucket: bucket, Key: key }),
		);
		return obj.LastModified ? obj.LastModified.getTime() : 0;
	} catch {
		const under = await listAllKeys(client, bucket, `updates/${updateId}/`);
		if (!under.length) return 0;
		return Math.max(...under.map((o) => o.lastModified?.getTime() || 0));
	}
}

async function deletePrefix(client, bucket, prefix) {
	const objects = await listAllKeys(client, bucket, prefix);
	if (!objects.length) return 0;
	let deleted = 0;
	for (let i = 0; i < objects.length; i += 1000) {
		const chunk = objects.slice(i, i + 1000);
		await client.send(
			new DeleteObjectsCommand({
				Bucket: bucket,
				Delete: {
					Objects: chunk.map(({ key }) => ({ Key: key })),
					Quiet: true,
				},
			}),
		);
		deleted += chunk.length;
	}
	return deleted;
}

/**
 * @param {object} opts
 * @param {import('@aws-sdk/client-s3').S3Client} opts.client
 * @param {string} opts.bucket
 * @param {string} [opts.origin]
 * @param {number} [opts.keep]
 * @param {boolean} [opts.execute]
 */
export async function pruneUpdates({
	client,
	bucket,
	origin = "ota",
	keep = 2,
	execute = false,
}) {
	if (!Number.isFinite(keep) || keep < 1) {
		throw new Error("--keep must be an integer >= 1");
	}

	const protectedIds = await protectedUpdateIds(client, bucket);
	const allIds = await listUpdateIds(client, bucket);

	const aged = await Promise.all(
		allIds.map(async (id) => ({
			id,
			mtime: await updateAge(client, bucket, id),
			protected: protectedIds.has(id),
		})),
	);
	aged.sort((a, b) => b.mtime - a.mtime);

	const keepers = new Set();
	for (const row of aged) {
		if (keepers.size >= keep) break;
		keepers.add(row.id);
	}
	for (const id of protectedIds) keepers.add(id);

	const toDelete = aged.filter((row) => !keepers.has(row.id));
	const kept = aged.filter((row) => keepers.has(row.id));

	let deletedObjects = 0;
	if (execute) {
		for (const row of toDelete) {
			deletedObjects += await deletePrefix(
				client,
				bucket,
				`updates/${row.id}/`,
			);
		}
	}

	return {
		origin,
		bucket,
		dryRun: !execute,
		keep,
		protected: [...protectedIds],
		kept: kept.map((r) => ({
			updateId: r.id,
			mtime: r.mtime ? new Date(r.mtime).toISOString() : null,
			protected: r.protected,
		})),
		wouldDelete: toDelete.map((r) => ({
			updateId: r.id,
			mtime: r.mtime ? new Date(r.mtime).toISOString() : null,
		})),
		deletedUpdates: execute ? toDelete.map((r) => r.id) : [],
		deletedObjects: execute ? deletedObjects : 0,
	};
}
