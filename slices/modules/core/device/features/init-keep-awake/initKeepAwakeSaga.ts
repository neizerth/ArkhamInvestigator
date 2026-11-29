import { initAppUI } from "@modules/core/app/shared/lib";
import { put, select, takeEvery } from "redux-saga/effects";
import { setKeepAwake } from "../../entities/keep-awake";
import { selectKeepAwake } from "../../shared/lib";

function* worker() {
	// Respect persisted preference — do not force-enable on every launch.
	const enabled: ReturnType<typeof selectKeepAwake> =
		yield select(selectKeepAwake);
	yield put(setKeepAwake(enabled));
}

export function* initKeepAwakeSaga() {
	yield takeEvery(initAppUI.match, worker);
}
