import { createSlice } from "@reduxjs/toolkit";
import { createSliceState } from "redux-toolkit-helpers";
import { BAKED_OTA_UPDATE_URL } from "../../../shared/config";

export type OtaHostState = {
	/** Last probed / merged candidate list fingerprint source */
	otaHosts: string[];
	otaHostsFingerprint: string;
	/** Remote hosts from status.json `ota_hosts` */
	otaRemoteHosts: string[];
	otaActiveUrl: string | null;
	otaManualUrl: string;
	/** Default auto — JS check/fetch after start */
	otaAutoUpdate: boolean;
	otaDownloading: boolean;
	otaLastProbeAt: number | null;
};

const initialState: OtaHostState = {
	otaHosts: [],
	otaHostsFingerprint: "",
	otaRemoteHosts: [],
	otaActiveUrl: BAKED_OTA_UPDATE_URL,
	otaManualUrl: "",
	otaAutoUpdate: true,
	otaDownloading: false,
	otaLastProbeAt: null,
};

const state = createSliceState(initialState);

export const otaHost = createSlice({
	name: "otaHost",
	...state,
});

export const {
	setOtaHosts,
	setOtaHostsFingerprint,
	setOtaRemoteHosts,
	setOtaActiveUrl,
	setOtaManualUrl,
	setOtaAutoUpdate,
	setOtaDownloading,
	setOtaLastProbeAt,
} = otaHost.actions;

export const {
	selectOtaHosts,
	selectOtaHostsFingerprint,
	selectOtaRemoteHosts,
	selectOtaActiveUrl,
	selectOtaManualUrl,
	selectOtaAutoUpdate,
	selectOtaDownloading,
	selectOtaLastProbeAt,
} = otaHost.selectors;

export default otaHost.reducer;
