import { waitForClosedBoardDescription } from "@modules/board/base/shared/lib/store/features/waitForClosedBoardDescription";
import { changeSignatureDetails } from "@modules/signature/base/entities/lib";
import { put, takeEvery } from "redux-saga/effects";
import { changeBoardSignatureDetails } from "./changeBoardSignatureDetails";

function* worker() {
	yield waitForClosedBoardDescription();
	yield put(changeSignatureDetails());
}

export function* changeBoardSignatureDetailsSaga() {
	yield takeEvery(changeBoardSignatureDetails.match, worker);
}
