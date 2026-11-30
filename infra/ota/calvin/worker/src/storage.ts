import { latestPointerKey, updateManifestKey } from "./keys";
import type { Env, LatestPointer, Platform, StoredManifest } from "./types";

export { latestPointerKey, updateManifestKey } from "./keys";

export async function readJsonObject<T>(
	bucket: R2Bucket,
	key: string,
): Promise<T | null> {
	const object = await bucket.get(key);
	if (!object) {
		return null;
	}
	return (await object.json()) as T;
}

export async function getLatestPointer(
	env: Env,
	channel: string,
	runtime: string,
	platform: Platform,
): Promise<LatestPointer | null> {
	return readJsonObject<LatestPointer>(
		env.OTA_BUCKET,
		latestPointerKey(channel, runtime, platform),
	);
}

export async function getStoredManifest(
	env: Env,
	updateId: string,
): Promise<StoredManifest | null> {
	return readJsonObject<StoredManifest>(
		env.OTA_BUCKET,
		updateManifestKey(updateId),
	);
}

export async function getObject(
	env: Env,
	key: string,
): Promise<R2ObjectBody | null> {
	return env.OTA_BUCKET.get(key);
}
