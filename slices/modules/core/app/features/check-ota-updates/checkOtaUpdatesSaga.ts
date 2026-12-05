import { sendNotification } from "@modules/core/notifications/shared/lib";
import * as Updates from "expo-updates";
import { call, put, takeEvery } from "redux-saga/effects";
import {
	canUseOtaUpdates,
	otaReloadScreenOptions,
	setOtaDownloading,
} from "../../entities/otaHost";
import { checkOtaUpdates } from "./checkOtaUpdates";
import { waitForArtworkPriority } from "./waitForArtworkPriority";

const reloadWithTheme = () =>
	Updates.reloadAsync({ reloadScreenOptions: otaReloadScreenOptions });

function* worker({ payload }: ReturnType<typeof checkOtaUpdates>): Generator {
	const notify = payload?.notify ?? false;

	if (!canUseOtaUpdates()) {
		if (notify) {
			yield put(
				sendNotification({
					type: "info",
					message: "ota.unavailable",
				}),
			);
		}
		return;
	}

	yield* waitForArtworkPriority();

	try {
		const check: Awaited<ReturnType<typeof Updates.checkForUpdateAsync>> =
			yield call([Updates, "checkForUpdateAsync"]);

		if (check.isRollBackToEmbedded) {
			yield put(setOtaDownloading(true));
			yield call([Updates, "fetchUpdateAsync"]);
			yield put(setOtaDownloading(false));
			yield call(reloadWithTheme);
			return;
		}

		if (!check.isAvailable) {
			if (notify) {
				yield put(
					sendNotification({
						type: "info",
						message: "ota.upToDate",
					}),
				);
			}
			return;
		}

		yield put(setOtaDownloading(true));
		const fetchResult: Awaited<ReturnType<typeof Updates.fetchUpdateAsync>> =
			yield call([Updates, "fetchUpdateAsync"]);
		yield put(setOtaDownloading(false));

		if (fetchResult.isNew || fetchResult.isRollBackToEmbedded) {
			yield call(reloadWithTheme);
			return;
		}

		if (notify) {
			yield put(
				sendNotification({
					type: "info",
					message: "ota.upToDate",
				}),
			);
		}
	} catch (e) {
		yield put(setOtaDownloading(false));
		if (notify) {
			const error = e instanceof Error ? e.message : "unknown";
			yield put(
				sendNotification({
					type: "error",
					message: "ota.failed",
					data: { error },
				}),
			);
		}
	}
}

export function* checkOtaUpdatesSaga() {
	yield takeEvery(checkOtaUpdates.match, worker);
}
