import { spawn } from "redux-saga/effects";
import { checkInitialAppUpdatesSaga } from "./check-initial-app-updates/checkInitialAppUpdatesSaga";
import { checkOtaUpdatesSaga } from "./check-ota-updates";
import { checkOutdatedAppSaga } from "./check-outdated-app/checkOutdatedAppSaga";
import { initAppUISaga } from "./init-app-ui/initAppUISaga";
import { initContentHostsSaga } from "./init-content-hosts";
import { initOtaHostsSaga } from "./init-ota-hosts";
import { restartAppModalActionSaga } from "./restart-app-modal-action/restartAppSaga";
import { updateAppDataSaga } from "./update-app-data/sagas";

export function* appFeaturesSaga() {
	yield spawn(initAppUISaga);
	yield spawn(checkOutdatedAppSaga);
	yield spawn(checkInitialAppUpdatesSaga);
	yield spawn(updateAppDataSaga);
	yield spawn(restartAppModalActionSaga);
	yield spawn(initOtaHostsSaga);
	yield spawn(initContentHostsSaga);
	yield spawn(checkOtaUpdatesSaga);
}
