import type { PropsWithBoardId } from "@modules/board/base/shared/model";
import { boardHistoryPrefix } from "@modules/board/history/shared/config";
import { createAction } from "@reduxjs/toolkit";

export type SetValueFromHistoryIndexPayload = PropsWithBoardId & {
	historyIndex: number;
};

export const setValueFromHistoryIndex =
	createAction<SetValueFromHistoryIndexPayload>(
		`${boardHistoryPrefix}/setValueFromIndex`,
	);
