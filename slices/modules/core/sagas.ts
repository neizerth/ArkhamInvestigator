import { spawn } from "redux-saga/effects";
import { appSaga } from "./app/sagas";
import { assetsSaga } from "./assets/sagas";
import { clipboardSaga } from "./clipboard/sagas";
import { deviceSaga } from "./device/sagas";
import { diskSaga } from "./disk/sagas";
import { hapticSaga } from "./haptic/sagas";
import { i18nSaga } from "./i18n/sagas";
import { iconSaga } from "./icon/sagas";
import { imageSaga } from "./image/sagas";
import { logSaga } from "./log/sagas";
import { modalSaga } from "./modal/sagas";
import { networkSaga } from "./network/sagas";
import { notificationsSaga } from "./notifications/sagas";
import { routerSaga } from "./router/sagas";
import { soundSaga } from "./sound/sagas";
import { themeSaga } from "./theme/sagas";

export function* coreModulesSaga() {
	yield spawn(hapticSaga);
	yield spawn(soundSaga);

	yield spawn(deviceSaga);
	yield spawn(notificationsSaga);
	yield spawn(modalSaga);
	yield spawn(imageSaga);
	yield spawn(themeSaga);

	yield spawn(i18nSaga);
	yield spawn(assetsSaga);
	yield spawn(iconSaga);
	yield spawn(diskSaga);
	yield spawn(networkSaga);
	yield spawn(routerSaga);
	yield spawn(appSaga);
	yield spawn(clipboardSaga);
	yield spawn(logSaga);
}
