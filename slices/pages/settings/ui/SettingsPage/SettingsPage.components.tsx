import {
	Button as BaseButton,
	Page as BasePage,
	Row as BaseRow,
	Section as BaseSection,
	ScrollView,
	TextView,
} from "@shared/ui";
import { StoreCheckbox } from "@widgets/control/store-checkbox";
import { StoreSelect } from "@widgets/control/store-select";
import { TopBarButton } from "@widgets/navigation";
import { View } from "react-native";
import styled from "styled-components/native";
import { PickerSettings } from "../PickerSettings";
import { SoundSettings } from "../SoundSettings";

export const Page = styled(BasePage)`
`;

export const Section = styled(BaseSection).attrs(({ theme }) => ({
	bodyStyle: {
		gap: theme.size.gap.default,
	},
}))`
`;

export const Button = styled(BaseButton).attrs(({ theme }) => ({
	textStyle: {
		fontSize: theme.font.size.default,
	},
}))`
	flex: 1;
`;

export const BarButton = styled(TopBarButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 18,
		lineHeight: 18,
		color: theme.color.light10,
	},
}))`
  align-items: flex-end;
`;

export const Container = styled(View)`
  background-color: ${({ theme }) => theme.color.dark40};
  flex: 1;
  align-items: center;
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.large}px;
`;

export const Rule = styled(View)`
	flex: 1;
	height: 1px;
	background-color: ${({ theme }) => theme.color.dark30};
`;

export const Row = styled(BaseRow)`
  flex-direction: row;
  align-items: center;
	justify-content: stretch;
`;

export const Label = styled(TextView).attrs({
	contentContainerStyle: {
		minWidth: 80,
	},
})`
  font-size: ${({ theme }) => theme.font.size.default}px;
  text-align: right;
`;

export const Select: typeof StoreSelect = styled(StoreSelect).attrs({
	contentContainerStyle: {
		flex: 1,
	},
})`

`;

export const Checkbox = styled(StoreCheckbox).attrs({
	contentContainerStyle: {
		flex: 1,
	},
})`
  flex: 1;
  justify-content: flex-end;
`;

export const Picker = styled(PickerSettings)`
  flex: 1;
`;

export const Sound = styled(SoundSettings)`
  flex: 1;
`;

export const PageContent = styled(ScrollView)`
  flex: 1;
  padding: ${({ theme }) =>
		`0px ${theme.size.gap.medium}px ${theme.navbarHeight}px ${theme.size.gap.medium}px`};
  margin-bottom: ${({ theme }) => theme.size.gap.default}px;
`;
