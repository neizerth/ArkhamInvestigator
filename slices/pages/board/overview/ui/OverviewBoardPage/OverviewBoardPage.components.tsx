import { ContextModal } from "@modules/core/modal/shared/base/ui";
import { Row } from "@shared/ui";
import { ArrowButton } from "@shared/ui/control/button/ArrowButton";
import { View } from "react-native";
import { ActivityIndicator } from "react-native";
import styled, { css } from "styled-components/native";
import { OverviewInvestigator } from "../OverviewInvestigator";

export const Container = styled(ContextModal).attrs(({ theme }) => ({
	contentStyle: {
		backgroundColor: theme.color.dark30,
	},
}))`
  flex: 1;
  ${({ theme }) => theme.platform.ios && "justify-content: flex-start;"}
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Board = styled(OverviewInvestigator)`
  
`;

export const List = styled(View)`
  
`;

export const Separator = styled(View)`
  ${({ theme: { color, size } }) => css`
  border-top-width: 1px;
  border-top-color: ${color.dark10};
  margin: 0 ${size.gap.small}px;
`}`;

export const Item = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
  height: 432px;
	padding: ${({ theme }) => theme.size.gap.default}px 0;
  justify-content: center;
`;

export const Button = styled(ArrowButton)`
  flex: 1;
`;

export const Actions = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;
