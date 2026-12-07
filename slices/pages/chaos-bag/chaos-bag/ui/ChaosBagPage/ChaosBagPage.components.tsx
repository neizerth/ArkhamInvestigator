import { ChaosTokenList } from "@modules/chaos-bag/base/entities/ui";
import { Button, Page } from "@shared/ui";
import { Row, Text } from "@shared/ui";
import { ContentPage } from "@widgets/content";
import { TopBar } from "@widgets/navigation";
import { View } from "react-native";
import styled, { css } from "styled-components/native";

const withBackground = css`
	background-color: ${({ theme }) => theme.color.dark30};
`;
export const Container = styled(ContentPage)`
  ${withBackground}
`;
export const LandscapeContainer = styled(Page)`
	${withBackground};
`;

export const LandscapeContent = styled(View)`
	flex: 1;
	${({ theme: { safeAreaInsets } }) => css`
		padding: 0px ${safeAreaInsets.right}px ${safeAreaInsets.bottom}px ${safeAreaInsets.left}px;
	`}
	${({ theme: { orientation } }) =>
		orientation.landscape &&
		css`
			gap: 10px;
		`}
`;

export const LandscapeActions = styled(Row)`
	justify-content: flex-end;
	padding-right: ${({ theme: { size } }) => size.gap.medium}px;
`;

export const LandscapeBar = styled(TopBar).attrs({
	titleStyle: {
		textAlign: "left",
	},
})`
	justify-content: flex-start;
`;

export const Bag = styled(ChaosTokenList)`
	flex: 1;
`;

export const Reference = styled(Row)`
  ${({ theme: { size } }) => css`
		padding: ${size.gap.default}px;
		align-items: center;
		gap: ${size.gap.large}px;
	`}
	${({ theme: { orientation } }) =>
		orientation.landscape &&
		css`
			flex: 1;
			justify-content: flex-end;
		`}
`;

export const ReferenceText = styled(Text)`
  
`;

const TopButton = styled(Button).attrs(({ theme }) => ({
	textStyle: {
		fontSize: theme.font.size.small,
		textAlign: "left",
	},
	iconStyle: {
		fontSize: 14,
	},
}))`
`;

export const ReferenceButton = styled(TopButton)`
	flex: 1;
	padding: 0;
	${({ theme: { orientation } }) =>
		orientation.landscape &&
		css`
			justify-content: flex-end;
		`}
`;
