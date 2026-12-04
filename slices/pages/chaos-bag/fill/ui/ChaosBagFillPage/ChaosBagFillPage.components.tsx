import { ChaosToken } from "@modules/chaos-bag/base/shared/ui";
import { ContextModal } from "@modules/core/modal/shared/base/ui";
import { ScenarioDifficultySelect } from "@modules/stories/entities/ui";
import { Button } from "@shared/ui";
import { Row } from "@shared/ui";
import { DifficultyTokens } from "@widgets/control/reference-select/ui/ReferenceSelect/ReferenceSelect.components";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(ContextModal).attrs(({ theme }) => ({
	contentStyle: {
		backgroundColor: theme.color.dark30,
		paddingRight: theme.size.gap.small,
		paddingLeft: theme.size.gap.small,
	},
}))`
  flex: 1;
  justify-content: flex-start;
`;

export const Select = styled(ScenarioDifficultySelect)`
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px
`;

export const Preview = styled(DifficultyTokens)`
`;

export const Token = styled(ChaosToken)`
  
`;

export const Actions = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px
`;

export const Action = styled(Button)`
  flex: 1;
`;

export const Cancel = styled(Action)`
  background-color: ${({ theme }) => theme.color.dark20};
`;

export const Ok = styled(Action).attrs(({ theme }) => ({
	textStyle: {
		color: theme.color.text,
	},
	iconStyle: {
		color: theme.color.text,
	},
}))`
  background-color: ${({ theme }) => theme.color.light10};
`;
