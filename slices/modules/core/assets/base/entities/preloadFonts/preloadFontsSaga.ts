import { setFontsLoaded } from "@modules/core/assets/base/shared/lib";
import { loadCachedIcons } from "@modules/core/icon/features/load-cached-icons";
import { call, put, takeEvery } from "redux-saga/effects";
import { preloadFontMap } from "./preloadFontMap";
import { preloadFonts } from "./preloadFonts";

function* worker() {
	yield call(preloadFontMap);
	yield put(setFontsLoaded(true));
	yield put(loadCachedIcons());
}

export function* preloadFontsSaga() {
	yield takeEvery(preloadFonts.match, worker);
}
