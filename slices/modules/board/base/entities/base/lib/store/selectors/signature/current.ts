import { selectBoardIsParallel } from "./selectBoardIsParallel";

import { selectBoardIsUnique } from "./selectBoardIsUnique";

export const selectCurrentIsParallel = selectBoardIsParallel("current");

export const selectCurrentIsUnique = selectBoardIsUnique("current");
