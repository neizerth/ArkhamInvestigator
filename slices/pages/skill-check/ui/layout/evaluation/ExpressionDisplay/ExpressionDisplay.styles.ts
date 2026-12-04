import { Copasetic } from "@assets/fonts";
import type { TextStyle, ViewStyle } from "react-native";
import type { DefaultTheme } from "styled-components/native";
import type { ExpressionDisplayType } from "./ExpressionDisplay.types";

export const typeFontSize = {
	primary: 40,
	secondary: 30,
};

export const statFontSize = {
	primary: 30,
	secondary: 25,
};

type ReturnStyle = {
	statStyle: TextStyle;
	textStyle: TextStyle;
	signStyle: TextStyle;
	expressionStyle: ViewStyle;
};

export const getExpressionDisplayStyles = (
	theme: DefaultTheme,
	type: ExpressionDisplayType,
): ReturnStyle => {
	const textStyle = {
		primary: {
			color: theme.color.light10,
			fontSize: typeFontSize.primary,
		},
		secondary: {
			color: theme.color.dark10,
			fontSize: typeFontSize.secondary,
		},
	};
	const statStyle = {
		fontSize: statFontSize[type],
		lineHeight: statFontSize[type],
		// marginTop: 4,
	};
	return {
		statStyle,
		textStyle: {
			...textStyle[type],
			fontFamily: Copasetic.regular,
			lineHeight: textStyle[type].fontSize,
		},
		expressionStyle: {
			justifyContent: "flex-end",
			alignItems: "center",
			gap: 3,
			height: 38,
		},
		signStyle: {
			marginLeft: -4,
			marginRight: -4,
		},
	};
};
