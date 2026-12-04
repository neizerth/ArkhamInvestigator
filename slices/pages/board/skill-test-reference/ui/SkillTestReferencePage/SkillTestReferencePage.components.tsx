import { IconButton } from "@shared/ui";

import { SkillTestReference } from "@modules/mechanics/rules/skill-test-timing/widgets/skill-test-reference";
import { Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  flex: 1;
  justify-content: center;
  align-items: center;

  background-color: ${({ theme }) => theme.color.modal.background.dark};
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Menu = styled(Row)`
  justify-content: space-between;
`;

export const Button = styled(IconButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 20,
		lineHeight: 20,
		color: theme.color.light10,
	},
}))`
  
`;

export const Reference = styled(SkillTestReference)`
  
`;
