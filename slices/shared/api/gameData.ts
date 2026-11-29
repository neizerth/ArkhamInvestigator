import { getApiUrl } from "../config";
import { BUILD_VERSION } from "../config/app";
import { loadJSON } from "../lib/util/promise";
import type { GameTranslationData } from "../model";

export const loadGameTranslationData = (language: string) =>
	loadJSON<GameTranslationData>(
		`${getApiUrl()}/${language}.json?v=${BUILD_VERSION}`,
	);
