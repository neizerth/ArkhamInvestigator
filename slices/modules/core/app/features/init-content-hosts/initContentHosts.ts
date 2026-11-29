import { createAction } from "@reduxjs/toolkit";

export const initContentHosts = createAction<{ force?: boolean } | undefined>(
	"app/initContentHosts",
);

export const detectDataHosts = createAction("app/detectDataHosts");
export const detectAssetHosts = createAction("app/detectAssetHosts");

export const applyDataManualUrl = createAction<{ url: string }>(
	"app/applyDataManualUrl",
);
export const applyAssetManualUrl = createAction<{ url: string }>(
	"app/applyAssetManualUrl",
);
