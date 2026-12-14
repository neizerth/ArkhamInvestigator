import { selectIsLandscape } from "@modules/core/device/shared/lib";
import { useAppSelector } from "@shared/lib";

export const useLandscapeOrientation = () => {
	return useAppSelector(selectIsLandscape);
};
