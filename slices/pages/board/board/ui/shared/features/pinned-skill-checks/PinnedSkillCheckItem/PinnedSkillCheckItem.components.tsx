import {
	CrimsonPro,
	EBGaramond,
	SanCn,
	SourceHanSansCN,
	Yoon,
} from "@assets/fonts";
import { withLocale } from "@modules/core/i18n/shared/lib";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row, TextView } from "@shared/ui";
import { SkillCheckExpressionDisplay } from "@widgets/game/skill-check";
import styled, { type DefaultTheme } from "styled-components/native";

export const Item = styled(TouchableOpacity)`
  align-items: center;
	flex-direction: row;
	padding: ${({ theme }) => theme.size.gap.small}px;
`;

export const ItemContent = styled(Row)`
  align-items: center;
	gap: 2px;
`;

const zhTitleTextConfig = {
	fontFamily: SourceHanSansCN.bold,
};

const titleTextStyle = (theme: DefaultTheme) => ({
	default: {
		color: theme.color.text,
		fontFamily: CrimsonPro.bold,
		fontSize: theme.font.size.default,
	},
	ru: {
		fontFamily: EBGaramond.bold,
	},
	ko: {
		fontFamily: SanCn.bold,
	},
	zh: zhTitleTextConfig,
	"zh-cn": zhTitleTextConfig,
});

export const Title = withLocale({
	Component: TextView,
	style: titleTextStyle,
});

const zhTextConfig = {
	fontFamily: SourceHanSansCN.bold,
};

const textStyle = (theme: DefaultTheme) => ({
	default: {
		color: theme.color.text,
		fontFamily: CrimsonPro.regular,
		fontSize: theme.font.size.default,
	},
	ru: {
		fontFamily: EBGaramond.regular,
	},
	ko: {
		fontFamily: Yoon.D330.regular,
	},
	zh: zhTextConfig,
	"zh-cn": zhTextConfig,
});

export const Text = withLocale({
	Component: TextView,
	style: textStyle,
});

export const Expression = styled(SkillCheckExpressionDisplay)`
  
`;
