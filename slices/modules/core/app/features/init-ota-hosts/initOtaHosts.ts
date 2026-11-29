import { createAction } from "@reduxjs/toolkit";

export type InitOtaHostsPayload = {
	/** Force probe even if candidate list fingerprint unchanged */
	force?: boolean;
};

export const initOtaHosts = createAction<InitOtaHostsPayload | undefined>(
	"app/initOtaHosts",
);

export const detectOtaHosts = createAction("app/detectOtaHosts");

export type ApplyOtaManualUrlPayload = {
	url: string;
};

export const applyOtaManualUrl = createAction<ApplyOtaManualUrlPayload>(
	"app/applyOtaManualUrl",
);
