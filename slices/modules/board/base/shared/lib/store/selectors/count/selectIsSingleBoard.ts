import type { RootState } from "@shared/model";
import { selectBoardsCount } from "./selectBoardsCount";

export const selectIsSingleBoard = (state: RootState) => {
	const boardsCount = selectBoardsCount(state);
	return boardsCount === 1;
};
