export const DEFAULT_OTA_UPDATE_URL =
	"https://u.expo.dev/5adfba1a-a202-4ecb-8450-1079290f35b8";

export const OTA_CHANNEL_NAME = "production";

export const OTA_REQUEST_HEADERS: Record<string, string> = {
	"expo-channel-name": OTA_CHANNEL_NAME,
};

export const OTA_PROBE_TIMEOUT_MS = 3000;

/** Baked-in env hosts (permanent; cannot be removed from candidate pool). */
export const ENV_OTA_HOSTS = (process.env.EXPO_PUBLIC_OTA_HOSTS ?? "")
	.split(",")
	.map((s) => s.trim())
	.filter(Boolean);

export const BAKED_OTA_UPDATE_URL = ENV_OTA_HOSTS[0] || DEFAULT_OTA_UPDATE_URL;
