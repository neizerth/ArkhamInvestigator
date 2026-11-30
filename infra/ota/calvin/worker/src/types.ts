export type Platform = "ios" | "android";

export type Env = {
	OTA_BUCKET: R2Bucket;
	DEFAULT_CHANNEL: string;
	DEFAULT_RUNTIME: string;
	ORIGIN_NAME: string;
};

export type LatestPointer = {
	updateId: string;
	createdAt: string;
	runtimeVersion: string;
	channel: string;
	platform: Platform;
	/** "update" serves a normal JS update; "rollback" returns roll-back-to-embedded directive. */
	type: "update" | "rollback";
};

export type StoredAsset = {
	key: string;
	contentType: string;
	urlPath: string;
	hash?: string;
	fileExtension?: string;
};

export type StoredManifest = {
	id: string;
	createdAt: string;
	runtimeVersion: string;
	launchAsset: StoredAsset;
	assets: StoredAsset[];
	metadata?: Record<string, unknown>;
	extra?: Record<string, unknown>;
};
