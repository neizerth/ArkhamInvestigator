import * as Updates from "expo-updates";
import { Platform } from "react-native";
import {
	BAKED_OTA_UPDATE_URL,
	OTA_REQUEST_HEADERS,
} from "../../../shared/config";

export const canUseOtaUpdates = () =>
	Platform.OS !== "web" && Updates.isEnabled;

export const applyOtaUrlOverride = (updateUrl: string) => {
	if (!canUseOtaUpdates()) {
		return;
	}

	Updates.setUpdateURLAndRequestHeadersOverride({
		updateUrl,
		requestHeaders: OTA_REQUEST_HEADERS,
	});
};

export const clearOtaUrlOverride = () => {
	if (!canUseOtaUpdates()) {
		return;
	}

	Updates.setUpdateURLAndRequestHeadersOverride(null);
};

export const resolveFallbackOtaUrl = (activeUrl: string | null) =>
	activeUrl || BAKED_OTA_UPDATE_URL;
