import { spawn } from "redux-saga/effects";
import { changeBoardSignatureDetailsSaga } from "./change-board-signature-details/changeBoardSignatureDetailsSaga";
import { replaceBoardSignatureSaga } from "./replace-board-signature/replaceBoardSignatureSaga";

export function* boardSignatureSaga() {
	yield spawn(replaceBoardSignatureSaga);
	yield spawn(changeBoardSignatureDetailsSaga);
}
