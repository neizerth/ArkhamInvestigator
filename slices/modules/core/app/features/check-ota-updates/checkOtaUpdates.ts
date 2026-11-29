import { createAction } from "@reduxjs/toolkit";

export type CheckOtaUpdatesPayload = {
	notify?: boolean;
};

export const checkOtaUpdates = createAction<CheckOtaUpdatesPayload>(
	"app/checkOtaUpdates",
);
