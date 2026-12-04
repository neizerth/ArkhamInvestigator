import { ContentPage } from "@widgets/content";
import { TopBarButton } from "@widgets/navigation";
import { ActivityIndicator } from "react-native";
import styled from "styled-components/native";

export const Page = styled(ContentPage)`
  background-color: ${({ theme }) => theme.color.dark30};
  padding-bottom: ${({ theme }) => theme.size.gap.default}px;
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
  flex: 1;
`;

export const BagButton = styled(TopBarButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 18,
		color: theme.color.light10,
	},
}))`
  align-items: flex-end;
`;
