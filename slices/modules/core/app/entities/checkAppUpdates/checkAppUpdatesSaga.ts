import { appIsOutdated, updateAppData } from "@modules/core/app/shared/lib";
import { selectCurrentLanguage } from "@modules/core/i18n/shared/lib";
import { updateIcons } from "@modules/core/icon/features/update-icons";
import { log } from "@modules/core/log/shared/config";
import { sendNotification } from "@modules/core/notifications/shared/lib";
import {
	selectMediaUpdateTime,
	selectMediaVersion,
} from "@modules/signature/base/shared/lib";
import { seconds } from "@shared/lib";
import type { ReturnAwaited } from "@shared/model";
import { put, retry, select, takeEvery } from "redux-saga/effects";
import { setAssetRemoteHosts, setDataRemoteHosts } from "../contentHost";
import { setOtaRemoteHosts } from "../otaHost";
import { updateAppInfo } from "../updateAppInfo";
import {
	appUpdatesCheckFailed,
	appUpdatesChecked,
	checkAppUpdates,
} from "./checkAppUpdates";
import { getAppStatusData } from "./getAppStatusData";
import { isOutdatedAppVersion, isUpdateNeeded } from "./lib";

function* worker({ payload }: ReturnType<typeof checkAppUpdates>) {
	const { notify } = payload;
	log.info("checking app updates");
	try {
		const maxTries = 3;
		const { data }: ReturnAwaited<typeof getAppStatusData> = yield retry(
			maxTries,
			seconds(1),
			getAppStatusData,
		);

		const { minClientVersion } = data;

		yield put(setOtaRemoteHosts(data.ota_hosts ?? []));
		yield put(setDataRemoteHosts(data.data_hosts ?? []));
		yield put(setAssetRemoteHosts(data.asset_hosts ?? []));

		const outdated = isOutdatedAppVersion(minClientVersion);

		if (outdated) {
			yield put(appIsOutdated());
			return;
		}

		const language: ReturnType<typeof selectCurrentLanguage> = yield select(
			selectCurrentLanguage,
		);
		const mediaVersion: ReturnType<typeof selectMediaVersion> =
			yield select(selectMediaVersion);
		const mediaUpdateTime: ReturnType<typeof selectMediaUpdateTime> =
			yield select(selectMediaUpdateTime);

		const needUpdate = isUpdateNeeded({
			info: data,
			language,
			mediaVersion,
			mediaUpdateTime,
		});

		if (notify && !needUpdate) {
			yield put(
				sendNotification({
					type: "info",
					message: "update.notNeeded",
				}),
			);
		}

		if (needUpdate) {
			log.info("updating app info");
			yield put(updateAppInfo(data));
			yield put(
				updateAppData({
					language,
				}),
			);
			yield put(updateIcons());
		}

		if (notify && needUpdate) {
			yield put(
				sendNotification({
					message: "update.updated",
					data: {
						version: data.version,
					},
				}),
			);
		}
		yield put(appUpdatesChecked(data));
	} catch (e) {
		console.error("error checking app updates", e);
		if (!(e instanceof Error)) {
			yield put(
				appUpdatesCheckFailed(new Error("Check app updates: unknown error")),
			);
			return;
		}

		if (notify) {
			yield put(
				sendNotification({
					type: "error",
					message: "update.failed",
					data: {
						error: e.message,
					},
				}),
			);
		}

		yield put(appUpdatesCheckFailed(e));
	}
}
export function* checkAppUpdatesSaga() {
	yield takeEvery(checkAppUpdates.match, worker);
}
