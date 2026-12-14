import { spawn } from "redux-saga/effects";
import { clearBoardOnNewGameSaga } from "./clear-board-on-new-game/clearBoardOnNewGameSaga";
import { boardDescriptionFeaturesSaga } from "./description/sagas";
import { leaveBoardSaga } from "./leave-board/leaveBoardSaga";
import { loadBoardSaga } from "./load-board/sagas";
import { setBoardSystemBarSaga } from "./set-board-system-bar/sagas";
import { boardSignatureSaga } from "./signature/sagas";
import { unloadBoardsOnInitSaga } from "./unload-boards-on-init/unloadBoardsOnInitSaga";

export function* boardBaseFeaturesSaga() {
	yield spawn(leaveBoardSaga);
	yield spawn(boardDescriptionFeaturesSaga);
	yield spawn(setBoardSystemBarSaga);
	yield spawn(loadBoardSaga);
	yield spawn(unloadBoardsOnInitSaga);
	yield spawn(clearBoardOnNewGameSaga);
	yield spawn(boardSignatureSaga);
}
