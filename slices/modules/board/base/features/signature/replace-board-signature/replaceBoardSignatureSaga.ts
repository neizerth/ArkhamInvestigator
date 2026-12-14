import { waitForClosedBoardDescription } from "@modules/board/base/shared/lib/store/features/waitForClosedBoardDescription";
import { goToPage } from "@modules/core/router/shared/lib";
import { setReplaceSignature } from "@modules/signature/signature-selection/shared/lib";
import { routes } from "@shared/config";
import { put, takeEvery } from "redux-saga/effects";
import { replaceBoardSignature } from "./replaceBoardSignature";

function* worker() {
	yield waitForClosedBoardDescription();
	yield put(setReplaceSignature(true));

	yield put(goToPage(routes.replaceInvestigator));
}

export function* replaceBoardSignatureSaga() {
	yield takeEvery(replaceBoardSignature.match, worker);
}
