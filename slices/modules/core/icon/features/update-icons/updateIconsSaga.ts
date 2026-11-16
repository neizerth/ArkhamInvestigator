import {
	createIconFontFamily,
	downloadIconAssets,
	loadIconFont,
} from "@modules/core/icon/entities/lib";
import {
	setIconFontFamily,
	setIcons,
} from "@modules/core/icon/shared/lib/store";
import { log } from "@modules/core/log/shared/config";
import type { ReturnAwaited } from "@shared/model";
import { call, put, takeEvery } from "redux-saga/effects";
import { updateIcons } from "./updateIcons";

function* worker() {
	try {
		log.info("updating icons");

		const { fontUri, icons }: ReturnAwaited<typeof downloadIconAssets> =
			yield call(downloadIconAssets);

		const fontFamily = createIconFontFamily();

		yield call(loadIconFont, { fontFamily, uri: fontUri });
		yield put(setIcons(icons));
		yield put(setIconFontFamily(fontFamily));

		log.info("icons updated", { count: icons.length, fontFamily });
	} catch (e) {
		log.error("icons update failed", e);
	}
}

export function* updateIconsSaga() {
	yield takeEvery(updateIcons.match, worker);
}
