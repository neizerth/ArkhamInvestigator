import { loadFont } from "@modules/core/assets/base/shared/lib";
import { remoteIconFontUri } from "@modules/core/icon/shared/config";

export const createIconFontFamily = () => `ArkhamIcons_${Date.now()}`;

type LoadIconFontOptions = {
	fontFamily: string;
	uri: string;
};

export const loadIconFont = ({ fontFamily, uri }: LoadIconFontOptions) =>
	loadFont({
		fontFamily,
		uri,
		fallbackUri: remoteIconFontUri(),
	});
