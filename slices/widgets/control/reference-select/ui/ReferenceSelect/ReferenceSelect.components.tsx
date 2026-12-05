import { GameText } from "@modules/core/theme/shared/ui";
import {
	ScenarioDifficultySelect,
	ScenarioDifficultyTokens,
} from "@modules/stories/entities/ui";
import { Checkbox as BaseCheckbox, Button, Row } from "@shared/ui";
import { ScrollView } from "@shared/ui";
import { Dimensions, View } from "react-native";

import type { AppTheme } from "@shared/model";
import styled, { css } from "styled-components/native";
import { StoreCheckbox } from "../../../store-checkbox";
import { ReferenceCardSelect } from "../ReferenceCardSelect";
import { ReferenceStorySelect } from "../ReferenceStorySelect";

const screen = Dimensions.get("screen");

export const Container = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Body = styled(View)`
  
`;

export const Header = styled(View)`

  ${({ theme }) =>
		theme.orientation.landscape &&
		css`
    flex-direction: row;
    justify-content: flex-end;
    gap: ${theme.size.gap.default}px;
  `}
`;

const getScrollAreaMaxHeight = ({ theme }: { theme: AppTheme }) => {
	const { orientation, safeAreaInsets } = theme;

	const subtractHeight = orientation.landscape
		? 200 - safeAreaInsets.bottom
		: 290;
	return screen.height - subtractHeight;
};

export const ScrollArea = styled(ScrollView).attrs(({ theme }) => ({
	contentContainerStyle: {
		gap: theme.size.gap.default,
	},
}))`
  max-height: ${getScrollAreaMaxHeight}px;
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
  padding: 0 ${({ theme }) => theme.size.gap.small}px;
`;

export const Checkbox = styled(StoreCheckbox)`
  min-height: 40px;
  justify-content: flex-end;
`;

export const Check = styled(BaseCheckbox)`
  flex: 1;
  justify-content: flex-end;
`;

export const DifficultyTokens = styled(ScenarioDifficultyTokens)`
`;

export const StorySelect = styled(ReferenceStorySelect)`
`;

export const CardSelect = styled(ReferenceCardSelect)`
`;

export const DifficultySelect = styled(ScenarioDifficultySelect)`
`;

export const ReferenceText = styled(GameText)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;

export const ReferencePreview = styled(View)`
  border: 1px solid ${({ theme }) => theme.color.light10};
  padding: ${({ theme }) => theme.size.gap.default}px;
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
`;

export const Actions = styled(Row)`
  padding: 0 ${({ theme }) => theme.size.gap.small}px;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Cancel = styled(Button)`
  background-color: ${({ theme }) => theme.color.dark15};
  flex: 1;
`;

export const Ok = styled(Button).attrs(({ theme }) => ({
	textStyle: {
		color: theme.color.text,
	},
	iconStyle: {
		color: theme.color.text,
	},
}))`
  background-color: ${({ theme }) => theme.color.light10};
  flex: 1;
`;
