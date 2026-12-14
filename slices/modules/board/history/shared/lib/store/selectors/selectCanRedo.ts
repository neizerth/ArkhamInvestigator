import { selectBoardProp } from "@modules/board/base/shared/lib/store/selectors/props/selectBoardProp";
import type { BoardId } from "@modules/board/base/shared/model";
import { createSelector } from "@reduxjs/toolkit";

export const selectCanRedo = (boardId: BoardId) =>
	createSelector(
		[
			selectBoardProp({
				boardId,
				prop: "history",
			}),
			selectBoardProp({
				boardId,
				prop: "historyIndex",
			}),
		],
		(history, historyIndex) => {
			const historyLength = history?.length || -1;
			const historyEnabled = historyLength > 0;

			return historyEnabled && historyIndex < historyLength - 1;
		},
	);
