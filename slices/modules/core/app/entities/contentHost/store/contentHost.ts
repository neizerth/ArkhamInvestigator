import { createSlice } from "@reduxjs/toolkit";
import {
	DEFAULT_ASSET_URL,
	DEFAULT_INVESTIGATORS_API_URL,
} from "@shared/config";
import { Platform } from "react-native";
import { createSliceState } from "redux-toolkit-helpers";

export type ContentHostState = {
	dataHosts: string[];
	dataHostsFingerprint: string;
	dataRemoteHosts: string[];
	dataActiveUrl: string;
	dataManualUrl: string;
	assetHosts: string[];
	assetHostsFingerprint: string;
	assetRemoteHosts: string[];
	assetActiveUrl: string;
	assetManualUrl: string;
};

const initialState: ContentHostState = {
	dataHosts: [],
	dataHostsFingerprint: "",
	dataRemoteHosts: [],
	dataActiveUrl: DEFAULT_INVESTIGATORS_API_URL,
	dataManualUrl: "",
	assetHosts: [],
	assetHostsFingerprint: "",
	assetRemoteHosts: [],
	assetActiveUrl: DEFAULT_ASSET_URL,
	assetManualUrl: "",
};

const state = createSliceState(initialState);

export const contentHost = createSlice({
	name: "contentHost",
	...state,
});

export const {
	setDataHosts,
	setDataHostsFingerprint,
	setDataRemoteHosts,
	setDataActiveUrl,
	setDataManualUrl,
	setAssetHosts,
	setAssetHostsFingerprint,
	setAssetRemoteHosts,
	setAssetActiveUrl,
	setAssetManualUrl,
} = contentHost.actions;

export const {
	selectDataHosts,
	selectDataHostsFingerprint,
	selectDataRemoteHosts,
	selectDataActiveUrl,
	selectDataManualUrl,
	selectAssetHosts,
	selectAssetHostsFingerprint,
	selectAssetRemoteHosts,
	selectAssetActiveUrl,
	selectAssetManualUrl,
} = contentHost.selectors;

export const shouldUseDefaultAssetHost = Platform.OS !== "ios";

export default contentHost.reducer;
