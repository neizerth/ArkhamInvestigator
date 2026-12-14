import {
	isBoardExists,
	selectBoardById,
	setBoard,
} from "@modules/board/base/shared/lib";
import { getBoardFromHistory } from "@modules/board/history/shared/lib";
import { selectCleanInvestigatorBoard } from "@modules/mechanics/board/base/entities/lib";
import { put, select, takeEvery } from "redux-saga/effects";
import { setValueFromHistoryIndex } from "./setValueFromHistoryIndex";

function* worker({ payload }: ReturnType<typeof setValueFromHistoryIndex>) {
	const { historyIndex, boardId } = payload;

	const boardSelector = selectBoardById(boardId);
	const board: ReturnType<typeof boardSelector> = yield select(boardSelector);

	const cleanBoardSelector = selectCleanInvestigatorBoard(boardId);
	const cleanBoard: ReturnType<typeof cleanBoardSelector> =
		yield select(cleanBoardSelector);

	if (!isBoardExists(board)) {
		return;
	}

	const { history } = board;

	const data = getBoardFromHistory({
		cleanBoard,
		board,
		history,
		historyIndex,
	});

	yield put(
		setBoard({
			boardId,
			data,
			history: false,
		}),
	);
}

export function* setValueFromHistoryIndexSaga() {
	yield takeEvery(setValueFromHistoryIndex.match, worker);
}
