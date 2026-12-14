import { put, takeEvery } from "redux-saga/effects";
import { setValueFromHistoryIndex } from "../setValueFromHistoryIndex";
import { beginHistory } from "./beginHistory";

function* worker() {
	yield put(
		setValueFromHistoryIndex({
			boardId: "current",
			historyIndex: -1,
		}),
	);
}

export function* beginHistorySaga() {
	yield takeEvery(beginHistory.match, worker);
}
