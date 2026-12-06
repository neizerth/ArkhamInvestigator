import * as Updates from "expo-updates";
import { Platform } from "react-native";
import {
	BAKED_OTA_UPDATE_URL,
	OTA_REQUEST_HEADERS,
} from "../../../shared/config";

/**
 * Development builds report `Updates.isEnabled` and then reject every updates
 * API, including `setUpdateURLAndRequestHeadersOverride`. An uncaught throw
 * there cancels the OTA host saga. Debug bundles have no updates runtime.
 */
export const canUseOtaUpdates = () =>
	Platform.OS !== "web" && !__DEV__ && Updates.isEnabled;

const overrideUpdateUrl = (
	config: { updateUrl: string; requestHeaders: Record<string, string> } | null,
) => {
	if (!canUseOtaUpdates()) {
		return false;
	}

	try {
		Updates.setUpdateURLAndRequestHeadersOverride(config);
		return true;
	} catch {
		return false;
	}
};

export const applyOtaUrlOverride = (updateUrl: string) =>
	overrideUpdateUrl({
		updateUrl,
		requestHeaders: OTA_REQUEST_HEADERS,
	});

export const clearOtaUrlOverride = () => overrideUpdateUrl(null);

export const resolveFallbackOtaUrl = (activeUrl: string | null) =>
	activeUrl || BAKED_OTA_UPDATE_URL;
