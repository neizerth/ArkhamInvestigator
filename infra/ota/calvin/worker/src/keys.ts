import type { Platform } from "./types";

export const latestPointerKey = (
	channel: string,
	runtime: string,
	platform: Platform,
) => `manifests/${channel}/${runtime}/${platform}/latest.json`;

export const updateManifestKey = (updateId: string) =>
	`updates/${updateId}/manifest.json`;
