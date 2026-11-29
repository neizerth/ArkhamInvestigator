import { appStarted } from "@modules/core/app/shared/lib";
import { setArtworkUrl } from "@modules/core/theme/shared/lib";
import { dataAPI } from "@shared/api/data";
import { translationAPI } from "@shared/api/translation";
import {
	getAssetUrl,
	getInvestigatorsApiUrl,
	setApiUrl,
	setAssetUrl,
	setInvestigatorsApiUrl,
} from "@shared/config";
import { call, put, select, takeEvery } from "redux-saga/effects";
import {
	selectAssetHostsFingerprint,
	selectAssetRemoteHosts,
	selectDataHostsFingerprint,
	selectDataRemoteHosts,
	setAssetActiveUrl,
	setAssetHosts,
	setAssetHostsFingerprint,
	setAssetManualUrl,
	setDataActiveUrl,
	setDataHosts,
	setDataHostsFingerprint,
	setDataManualUrl,
	shouldUseDefaultAssetHost,
} from "../../entities/contentHost";
import {
	fingerprintOtaHosts,
	mergeOtaHosts,
	probeFirstAliveOtaHost,
} from "../../entities/otaHost";
import {
	applyAssetManualUrl,
	applyDataManualUrl,
	detectAssetHosts,
	detectDataHosts,
	initContentHosts,
} from "./initContentHosts";

const ENV_DATA_HOSTS = (process.env.EXPO_PUBLIC_DATA_HOSTS ?? "")
	.split(",")
	.map((s) => s.trim())
	.filter(Boolean);
const ENV_ASSET_HOSTS = (process.env.EXPO_PUBLIC_ASSET_HOSTS ?? "")
	.split(",")
	.map((s) => s.trim())
	.filter(Boolean);

function* mergeDataCandidates() {
	const remoteHosts: ReturnType<typeof selectDataRemoteHosts> = yield select(
		selectDataRemoteHosts,
	);
	return mergeOtaHosts(ENV_DATA_HOSTS, remoteHosts ?? []);
}

function* mergeAssetCandidates() {
	const remoteHosts: ReturnType<typeof selectAssetRemoteHosts> = yield select(
		selectAssetRemoteHosts,
	);
	return mergeOtaHosts(ENV_ASSET_HOSTS, remoteHosts ?? []);
}

function applyDataHost(url: string) {
	setInvestigatorsApiUrl(url);
	setApiUrl(url);
	dataAPI.defaults.baseURL = url;
	translationAPI.defaults.baseURL = url;
}

function* applyAssetHost(url: string) {
	setAssetUrl(url);
	if (shouldUseDefaultAssetHost) {
		yield put(setArtworkUrl(url));
	}
}

function* resolveDataHosts(force = false) {
	const hosts: string[] = yield* mergeDataCandidates();
	const fingerprint = fingerprintOtaHosts(hosts);
	const previous: ReturnType<typeof selectDataHostsFingerprint> = yield select(
		selectDataHostsFingerprint,
	);
	if (!force && fingerprint === previous) {
		return;
	}
	const alive: string | null = yield call(probeFirstAliveOtaHost, hosts);
	yield put(setDataHosts(hosts));
	yield put(setDataHostsFingerprint(fingerprint));
	const url = alive || getInvestigatorsApiUrl();
	applyDataHost(url);
	yield put(setDataActiveUrl(url));
}

function* resolveAssetHosts(force = false) {
	const hosts: string[] = yield* mergeAssetCandidates();
	const fingerprint = fingerprintOtaHosts(hosts);
	const previous: ReturnType<typeof selectAssetHostsFingerprint> = yield select(
		selectAssetHostsFingerprint,
	);
	if (!force && fingerprint === previous) {
		return;
	}
	const alive: string | null = yield call(probeFirstAliveOtaHost, hosts);
	yield put(setAssetHosts(hosts));
	yield put(setAssetHostsFingerprint(fingerprint));
	const url = alive || getAssetUrl();
	yield* applyAssetHost(url);
	yield put(setAssetActiveUrl(url));
}

function* initWorker({ payload }: ReturnType<typeof initContentHosts>) {
	const force = payload?.force ?? false;
	yield* resolveDataHosts(force);
	yield* resolveAssetHosts(force);
}

function* detectDataWorker() {
	yield* resolveDataHosts(true);
}

function* detectAssetWorker() {
	yield* resolveAssetHosts(true);
}

function* applyDataManualWorker({
	payload,
}: ReturnType<typeof applyDataManualUrl>) {
	const url = payload.url.trim();
	if (!url) return;
	yield put(setDataManualUrl(url));
	applyDataHost(url);
	yield put(setDataActiveUrl(url));
}

function* applyAssetManualWorker({
	payload,
}: ReturnType<typeof applyAssetManualUrl>) {
	const url = payload.url.trim();
	if (!url) return;
	yield put(setAssetManualUrl(url));
	yield* applyAssetHost(url);
	yield put(setAssetActiveUrl(url));
}

function* onAppStarted() {
	yield put(initContentHosts());
}

export function* initContentHostsSaga() {
	yield takeEvery(appStarted.match, onAppStarted);
	yield takeEvery(initContentHosts.match, initWorker);
	yield takeEvery(detectDataHosts.match, detectDataWorker);
	yield takeEvery(detectAssetHosts.match, detectAssetWorker);
	yield takeEvery(applyDataManualUrl.match, applyDataManualWorker);
	yield takeEvery(applyAssetManualUrl.match, applyAssetManualWorker);
}
