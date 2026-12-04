import { Copasetic, Enthalpy298, LineSeedKR, ZhenShuai } from "@assets/fonts";
import { withLocale } from "@modules/core/i18n/shared/lib";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { SkillCheckExpressionDisplay } from "../../../../../../../../../../../widgets/game/skill-check";

export const Container = styled(View)`
  
`;

const zhTextConfig = {
	fontFamily: ZhenShuai.regular,
	letterSpacing: 0.5,
};

export const Content = styled(TouchableOpacity)`
  position: absolute;
  bottom: 0;
  left: -50%;
  right: -50%;
  align-items: center;
`;

export const Expression = styled(SkillCheckExpressionDisplay)`
  color: ${({ theme }) => theme.color.light10};
  background-color: ${({ theme }) => theme.color.dark30};
  padding: 2px 5px;
  border-radius: 2px;
`;

export const Title = withLocale({
	style: (theme) => ({
		default: {
			fontFamily: Copasetic.regular,
			lineHeight: 25,
			color: theme.color.light10,
			fontSize: theme.font.size.small,
			paddingVertical: 2,
			paddingHorizontal: 5,
			backgroundColor: theme.color.dark30,
			textAlign: "center" as const,
		},
		ru: {
			fontFamily: Enthalpy298.regular,
		},
		ko: {
			fontFamily: LineSeedKR.regular,
			letterSpacing: -0.5,
		},
		zh: zhTextConfig,
		"zh-cn": zhTextConfig,
	}),
});
