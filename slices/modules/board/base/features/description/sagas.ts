import { spawn } from "redux-saga/effects";
import { updateBackgroundOnDescriptionUpdateSaga } from "./update-background-on-description-update/updateBoardBackgroundSaga";

export function* boardDescriptionFeaturesSaga() {
	yield spawn(updateBackgroundOnDescriptionUpdateSaga);
}
