import { selectCurrentBoardProp } from "@modules/board/base/shared/lib";
import { put, select, takeEvery } from "redux-saga/effects";
import { setValueFromHistoryIndex } from "../setValueFromHistoryIndex";
import { returnToNow } from "./returnToNow";

function* worker() {
	const historySelector = selectCurrentBoardProp("history");
	const history: ReturnType<typeof historySelector> =
		yield select(historySelector);

	const historyLength = history?.length || -1;

	yield put(
		setValueFromHistoryIndex({
			boardId: "current",
			historyIndex: historyLength - 1,
		}),
	);
}

export function* returnToNowSaga() {
	yield takeEvery(returnToNow.match, worker);
}
