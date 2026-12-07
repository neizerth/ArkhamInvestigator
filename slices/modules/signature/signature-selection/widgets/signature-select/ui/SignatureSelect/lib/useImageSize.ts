import { selectScreenOrientation } from "@modules/core/device/shared/lib";
import { getGridItemSize, useAppSelector } from "@shared/lib";
import { Orientation } from "expo-screen-orientation";
import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "styled-components/native";
import { FACTION_SELECT_ITEM_SIZE } from "../../../config";

export const minColumnsCount = 3;
export const maxImageSize = 100;

export const useImageSize = () => {
	const theme = useTheme();
	const orientation = useAppSelector(selectScreenOrientation);
	const isLandscape =
		orientation === Orientation.LANDSCAPE_RIGHT ||
		orientation === Orientation.LANDSCAPE_LEFT;

	const insets = useSafeAreaInsets();
	const window = useWindowDimensions();

	const leftInsets =
		orientation === Orientation.LANDSCAPE_LEFT ? 0 : insets.left;

	const horizontalInsets = leftInsets + insets.right;

	const width = isLandscape
		? window.width -
			FACTION_SELECT_ITEM_SIZE -
			horizontalInsets -
			theme.size.gap.small
		: window.width;

	return getGridItemSize({
		containerSize: width,
		gap: theme.size.gap.default,
		maxItemSize: maxImageSize,
		minCount: minColumnsCount,
		padding: theme.size.gap.default * 2,
	});
};
