import { appStarted } from "@modules/core/app/shared/lib";
import { sendNotification } from "@modules/core/notifications/shared/lib";
import { call, put, select, takeEvery } from "redux-saga/effects";
import {
	applyOtaUrlOverride,
	canUseOtaUpdates,
	fingerprintOtaHosts,
	mergeOtaHosts,
	probeFirstAliveOtaHost,
	selectOtaAutoUpdate,
	selectOtaHostsFingerprint,
	selectOtaRemoteHosts,
	setOtaActiveUrl,
	setOtaHosts,
	setOtaHostsFingerprint,
	setOtaLastProbeAt,
	setOtaManualUrl,
	setOtaRemoteHosts,
} from "../../entities/otaHost";
import { ENV_OTA_HOSTS } from "../../shared/config";
import { checkOtaUpdates } from "../check-ota-updates/checkOtaUpdates";
import {
	applyOtaManualUrl,
	detectOtaHosts,
	initOtaHosts,
} from "./initOtaHosts";

function* mergeCandidates() {
	const remoteHosts: ReturnType<typeof selectOtaRemoteHosts> =
		yield select(selectOtaRemoteHosts);
	return mergeOtaHosts(ENV_OTA_HOSTS, remoteHosts ?? []);
}

function* applyHost(url: string, notifyRestart: boolean) {
	if (!applyOtaUrlOverride(url)) {
		return;
	}
	yield put(setOtaActiveUrl(url));
	if (notifyRestart) {
		yield put(
			sendNotification({
				type: "info",
				message: "ota.restartRequired",
			}),
		);
	}
}

function* probeAndApply(hosts: string[], notifyRestart: boolean) {
	if (!canUseOtaUpdates()) {
		yield put(setOtaHosts(hosts));
		yield put(setOtaHostsFingerprint(fingerprintOtaHosts(hosts)));
		return;
	}

	if (hosts.length === 0) {
		yield put(setOtaHosts([]));
		yield put(setOtaHostsFingerprint(""));
		return;
	}

	const alive: string | null = yield call(probeFirstAliveOtaHost, hosts);
	const fingerprint = fingerprintOtaHosts(hosts);

	yield put(setOtaHosts(hosts));
	yield put(setOtaHostsFingerprint(fingerprint));
	yield put(setOtaLastProbeAt(Date.now()));

	if (alive) {
		yield* applyHost(alive, notifyRestart);
	}
}

function* initWorker({ payload }: ReturnType<typeof initOtaHosts>) {
	const force = payload?.force ?? false;
	const hosts: string[] = yield* mergeCandidates();
	const fingerprint = fingerprintOtaHosts(hosts);
	const previous: ReturnType<typeof selectOtaHostsFingerprint> = yield select(
		selectOtaHostsFingerprint,
	);

	if (!force && fingerprint === previous) {
		return;
	}

	yield* probeAndApply(hosts, Boolean(previous));
}

function* detectWorker() {
	const hosts: string[] = yield* mergeCandidates();
	yield* probeAndApply(hosts, true);
}

function* applyManualWorker({ payload }: ReturnType<typeof applyOtaManualUrl>) {
	const url = payload.url.trim();
	if (!url) {
		return;
	}

	yield put(setOtaManualUrl(url));
	yield* applyHost(url, true);
}

function* onRemoteHostsChanged() {
	yield put(initOtaHosts());
}

function* onAppStarted() {
	// Run host init inline so auto-check uses the latest override decision.
	yield* initWorker(initOtaHosts());

	const auto: ReturnType<typeof selectOtaAutoUpdate> =
		yield select(selectOtaAutoUpdate);
	if (auto) {
		yield put(checkOtaUpdates({ notify: false }));
	}
}

export function* initOtaHostsSaga() {
	yield takeEvery(appStarted.match, onAppStarted);
	yield takeEvery(initOtaHosts.match, initWorker);
	yield takeEvery(detectOtaHosts.match, detectWorker);
	yield takeEvery(applyOtaManualUrl.match, applyManualWorker);
	yield takeEvery(setOtaRemoteHosts.match, onRemoteHostsChanged);
}
