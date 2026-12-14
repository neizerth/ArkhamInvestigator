import { goToPage } from "@modules/core/router/shared/lib";
import { Platform } from "react-native";
import { delay, put, takeEvery } from "redux-saga/effects";
import { waitForClosedBoardDescription } from "../../shared/lib/store/features/waitForClosedBoardDescription";
import { leaveBoard } from "./leaveBoard";

function* worker({ payload }: ReturnType<typeof leaveBoard>) {
	yield waitForClosedBoardDescription();
	// Fabric can throw "child already has a parent" if replace runs in the same
	// tick as layout updates from the description animation or screen teardown.
	if (Platform.OS === "android") {
		yield delay(50);
	}

	yield put(goToPage(payload));
}

export function* leaveBoardSaga() {
	yield takeEvery(leaveBoard.match, worker);
}
