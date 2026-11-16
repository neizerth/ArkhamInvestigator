import { createSelector } from "@reduxjs/toolkit";
import { getIconMapping } from "../getIconMapping";
import { selectIcons } from "./icon";

export const selectIconMapping = createSelector([selectIcons], getIconMapping);
