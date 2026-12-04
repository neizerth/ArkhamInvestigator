import { ActivityIndicator, View } from "react-native";
import styled from "styled-components/native";
import { LayoutContainer } from "../../LayoutContainer";
import { ExpressionDisplay } from "../ExpressionDisplay";
import { ExpressionHistoryMemo as ExpressionHistory } from "../history/ExpressionHistory";

export const Container = styled(View)`
  padding: ${({ theme }) => theme.size.gap.default}px;
  padding-bottom: ${({ theme }) => theme.size.gap.large}px;
  align-items: center;
  gap: ${({ theme }) => theme.size.gap.large}px;
  padding: ${({ theme }) => theme.size.gap.default}px ${({ theme }) => theme.size.gap.large}px;
`;

export const Content = styled(LayoutContainer)`
  flex: 1;
  padding: 0px ${({ theme }) => theme.size.gap.default}px;
`;

export const Current = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const History = styled(ExpressionHistory).attrs({
	contentContainerStyle: {
		flex: 1,
		paddingBottom: 10,
	},
})`
`;

export const HistoryContainer = styled(View)`
  flex: 1;
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
  padding: ${({ theme }) => theme.size.gap.default}px 0;
  flex: 1;
`;

export const Expression = styled(ExpressionDisplay).attrs({
	expressionStyle: {
		justifyContent: "flex-end",
	},
})`
  justify-content: flex-end;
`;
