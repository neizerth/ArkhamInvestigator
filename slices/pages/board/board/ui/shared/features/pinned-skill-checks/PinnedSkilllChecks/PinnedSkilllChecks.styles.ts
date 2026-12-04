import {
	CrimsonPro,
	EBGaramond,
	FangSong,
	SanCn,
	SourceHanSansCN,
	Yoon,
} from "@assets/fonts";
import { getKeyConfig } from "@shared/lib";
import type { ExpressionDisplayProps } from "@widgets/game/skill-check";
import type { DefaultTheme } from "styled-components/native";

export const getExpressionDisplayStyle = (
	theme: DefaultTheme,
	language?: string,
): Partial<ExpressionDisplayProps> => {
	const zhConfig = {
		fontFamily: FangSong.regular,
	};

	const getTextStyle = getKeyConfig({
		default: {
			color: theme.color.text,
			fontSize: theme.font.size.default,
			lineHeight: 20,
			fontFamily: CrimsonPro.regular,
		},
		ru: {
			fontFamily: EBGaramond.regular,
		},
		ko: {
			fontFamily: Yoon.D330.regular,
			fontSize: 16,
		},
		zh: zhConfig,
		"zh-cn": zhConfig,
	});

	const zhValueConfig = {
		fontFamily: SourceHanSansCN.bold,
	};

	const getValueStyle = getKeyConfig({
		default: {
			fontFamily: CrimsonPro.bold,
		},
		ru: {
			fontFamily: EBGaramond.bold,
		},
		ko: {
			fontFamily: SanCn.bold,
		},
		zh: zhValueConfig,
		"zh-cn": zhValueConfig,
	});

	const textStyle = getTextStyle(language);
	const valueStyle = getValueStyle(language);
	return {
		expressionStyle: {
			gap: 2,
		},
		statStyle: {
			fontSize: theme.font.size.small,
		},
		textStyle,
		valueStyle,
	};
};
