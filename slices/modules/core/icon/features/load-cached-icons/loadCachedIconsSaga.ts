import {
	createIconFontFamily,
	loadIconFont,
	readCachedIconAssets,
} from "@modules/core/icon/entities/lib";
import {
	setIconFontFamily,
	setIcons,
} from "@modules/core/icon/shared/lib/store";
import { log } from "@modules/core/log/shared/config";
import type { ReturnAwaited } from "@shared/model";
import { call, put, takeEvery } from "redux-saga/effects";
import { loadCachedIcons } from "./loadCachedIcons";

function* worker() {
	try {
		const cached: ReturnAwaited<typeof readCachedIconAssets> =
			yield call(readCachedIconAssets);

		if (!cached) {
			return;
		}

		const fontFamily = createIconFontFamily();

		yield call(loadIconFont, { fontFamily, uri: cached.fontUri });
		yield put(setIcons(cached.icons));
		yield put(setIconFontFamily(fontFamily));

		log.info("cached icons loaded", {
			count: cached.icons.length,
			fontFamily,
		});
	} catch (e) {
		log.error("cached icons load failed", e);
	}
}

export function* loadCachedIconsSaga() {
	yield takeEvery(loadCachedIcons.match, worker);
}
