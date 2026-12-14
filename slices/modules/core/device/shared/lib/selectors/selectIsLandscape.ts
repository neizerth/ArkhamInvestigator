import type { RootState } from "@shared/model";

export const selectIsLandscape = ({ device }: RootState) =>
	device.screenOrientationType === "landscape";
