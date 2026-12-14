import { createAction } from "@reduxjs/toolkit";
import type { PropsWithBoardId } from "../../model";

export const boardChanged = createAction<PropsWithBoardId>("board/changed");
export const closeBoardModals = createAction("board/closeModals");
export const boardModalsClosed = createAction("board/modalsClosed");
