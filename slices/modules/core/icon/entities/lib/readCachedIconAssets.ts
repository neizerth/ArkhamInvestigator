import { getIconFontPaths } from "@modules/core/icon/shared/config";
import { StoreIcons } from "@modules/core/icon/shared/lib";
import * as FileSystem from "expo-file-system/legacy";

export const readCachedIconAssets = async () => {
	const { font } = getIconFontPaths();

	const [fontInfo, icons] = await Promise.all([
		FileSystem.getInfoAsync(font),
		StoreIcons.load(),
	]);

	if (!fontInfo.exists || !icons) {
		return null;
	}

	return {
		fontUri: font,
		icons,
	};
};
