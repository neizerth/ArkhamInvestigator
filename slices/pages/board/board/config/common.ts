import { Dimensions } from "react-native";

const screen = Dimensions.get("screen");

export const MAX_COLUMN_WIDTH = 600;

const largeScreen = screen.height > 640;

export const DEFAULT_PORTRAIT_DESCRIPTION_HEIGHT = largeScreen ? 70 : 80;

export const PINNED_CHECKS_MIN_HEIGHT = 60;

export const TOP_CONTENT_OFFSET = 178;

const landscapeRightWidth = Math.max(screen.width * 0.2, 120);
const landscapeRestWidth = screen.width - landscapeRightWidth;
const landscapeLeftWidth = landscapeRestWidth * 0.6;

export const landscapeGrid = {
	title: landscapeLeftWidth * 0.85,
	left: landscapeLeftWidth,
	center: landscapeRestWidth * 0.4,
	right: landscapeRightWidth,
};
