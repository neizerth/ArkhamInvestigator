import * as Shared from "@shared/ui";
import { TopBarButton } from "@widgets/navigation";
import { ActivityIndicator } from "react-native";
import styled from "styled-components/native";

export const Page = styled(Shared.Page)`
  background-color: ${({ theme }) => theme.color.dark30};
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
