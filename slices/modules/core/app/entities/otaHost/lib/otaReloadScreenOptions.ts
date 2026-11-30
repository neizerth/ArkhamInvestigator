import type { ReloadScreenOptions } from "expo-updates";

/** Matches splash / dark UI — default expo-updates reload is white + blue spinner. */
export const otaReloadScreenOptions: ReloadScreenOptions = {
	backgroundColor: "#000",
	fade: true,
	spinner: {
		enabled: true,
		color: "#D7D3C6", // color.light10
		size: "medium",
	},
};
