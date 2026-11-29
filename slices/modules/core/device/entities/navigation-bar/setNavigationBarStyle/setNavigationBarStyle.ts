import { createAction } from "@reduxjs/toolkit";
import type { SystemBarsProps } from "react-native-edge-to-edge";

type NavigationBarStyle = Exclude<
	NonNullable<SystemBarsProps["style"]>,
	string
>["navigationBar"];

export const setNavigationBarStyle = createAction<NavigationBarStyle>(
	"navigationBar/setStyle",
);
