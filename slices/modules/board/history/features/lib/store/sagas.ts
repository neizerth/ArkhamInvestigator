import { spawn } from "redux-saga/effects";
import { beginHistorySaga } from "./beginHistory/beginHistorySaga";
import { returnToNowSaga } from "./returnToNow/returnToNowSaga";
import { setValueFromHistoryIndexSaga } from "./setValueFromHistoryIndex/setValueFromHistoryIndexSaga";

export function* boardHistoryFeaturesSaga() {
	yield spawn(setValueFromHistoryIndexSaga);
	yield spawn(beginHistorySaga);
	yield spawn(returnToNowSaga);
}
