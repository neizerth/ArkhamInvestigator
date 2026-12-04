import {
	Button as BaseButton,
	Row as BaseRow,
	Section as BaseSection,
} from "@shared/ui";
import { ContentPage } from "@widgets/content";
import { View } from "react-native";
import styled from "styled-components/native";

export const Page = styled(ContentPage).attrs(({ theme }) => ({
	contentStyle: {
		paddingLeft: theme.size.gap.default,
		paddingRight: theme.size.gap.default,
	},
}))`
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

export const Container = styled(View)`
  background-color: ${({ theme }) => theme.color.dark40};
  flex: 1;
  align-self: stretch;
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.large}px;
  width: 100%;
`;

export const Row = styled(BaseRow)`
  flex-direction: row;
  align-items: center;
  justify-content: stretch;
`;

export const Status = styled(View)`
  padding: ${({ theme }) => theme.size.gap.default}px;
  background-color: ${({ theme }) => theme.color.dark30};
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
  width: 100%;
`;
