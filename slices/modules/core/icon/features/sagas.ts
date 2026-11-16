import { spawn } from "redux-saga/effects";
import { loadCachedIconsSaga } from "./load-cached-icons";
import { updateIconsSaga } from "./update-icons";

export function* iconFeaturesSaga() {
	yield spawn(updateIconsSaga);
	yield spawn(loadCachedIconsSaga);
}
