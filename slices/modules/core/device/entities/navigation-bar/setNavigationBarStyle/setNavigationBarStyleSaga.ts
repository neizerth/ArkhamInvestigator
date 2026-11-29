import { Platform } from "react-native";
import { SystemBars } from "react-native-edge-to-edge";
import { call, takeEvery } from "redux-saga/effects";
import { setNavigationBarStyle } from "./setNavigationBarStyle";

function* worker({ payload }: ReturnType<typeof setNavigationBarStyle>) {
	if (Platform.OS !== "android") {
		return;
	}
	yield call(SystemBars.setStyle, { navigationBar: payload });
}

export function* setNavigationBarStyleSaga() {
	yield takeEvery(setNavigationBarStyle.match, worker);
}
