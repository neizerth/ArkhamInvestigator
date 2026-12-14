import { spawn } from "redux-saga/effects";
import { boardHistoryFeaturesSaga } from "./features/lib/store/sagas";
import { boardHistorySharedSaga } from "./shared/lib/store/sagas";

export function* boardHistorySaga() {
	yield spawn(boardHistorySharedSaga);
	yield spawn(boardHistoryFeaturesSaga);
}
