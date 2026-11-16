import { loadAsync } from "expo-font";

type LoadFontOptions = {
	fontFamily: string;
	uri: string;
	fallbackUri?: string;
};

export const loadFont = async ({
	fontFamily,
	uri,
	fallbackUri,
}: LoadFontOptions) => {
	try {
		await loadAsync({
			[fontFamily]: { uri },
		});
	} catch (error) {
		if (!fallbackUri) {
			throw error;
		}

		// file:// can fail on iOS; HTTPS fallback is more reliable
		await loadAsync({
			[fontFamily]: { uri: fallbackUri },
		});
	}
};
