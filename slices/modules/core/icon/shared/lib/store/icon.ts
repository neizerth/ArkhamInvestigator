import { ArkhamIcons, ArkhamIconsData } from "@assets/fonts";
import { createSlice } from "@reduxjs/toolkit";
import type { ArkhamIcon } from "@shared/model";
import { createSliceState } from "redux-toolkit-helpers";

export type IconState = {
	icons: ArkhamIcon[];
	iconFontFamily: string;
};

const initialState: IconState = {
	icons: ArkhamIconsData,
	iconFontFamily: ArkhamIcons.default,
};

const state = createSliceState(initialState);

export const icon = createSlice({
	name: "icon",
	...state,
});

export const { setIcons, setIconFontFamily } = icon.actions;

export const { selectIcons, selectIconFontFamily } = icon.selectors;

export default icon.reducer;
