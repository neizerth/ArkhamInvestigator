import { Page } from "@shared/ui";
import { TopBarButton } from "@widgets/navigation";
import { FlatList } from "react-native-gesture-handler";
import styled from "styled-components/native";
import { ChaosBagRevealItem } from "../ChaosBagRevealItem";

export const Container = styled(Page)`
  background-color: ${({ theme }) => theme.color.dark30};
`;

export const List: typeof FlatList = styled(FlatList)`
  
`;

export const Item = styled(ChaosBagRevealItem)`
  
`;

export const ClearButton = styled(TopBarButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 18,
		lineHeight: 18,
		color: theme.color.light10,
	},
}))`
  align-items: flex-end;
`;
