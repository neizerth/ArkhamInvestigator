import {
	getIconFontPaths,
	remoteIconFontUri,
	remoteIconJsonUri,
} from "@modules/core/icon/shared/config";
import { StoreIcons } from "@modules/core/icon/shared/lib";
import type { ArkhamIcon } from "@shared/model";
import * as FileSystem from "expo-file-system/legacy";

export const downloadIconAssets = async () => {
	const paths = getIconFontPaths();

	await FileSystem.makeDirectoryAsync(paths.dir, {
		intermediates: true,
	});

	const [fontResult, jsonResponse] = await Promise.all([
		FileSystem.downloadAsync(remoteIconFontUri(), paths.font),
		fetch(remoteIconJsonUri()),
	]);

	if (fontResult.status !== 200) {
		throw new Error(`Icon font download failed: ${fontResult.status}`);
	}

	if (!jsonResponse.ok) {
		throw new Error(`Icon json download failed: ${jsonResponse.status}`);
	}

	const icons = (await jsonResponse.json()) as ArkhamIcon[];

	await StoreIcons.save(icons);

	return {
		fontUri: fontResult.uri,
		icons,
	};
};
