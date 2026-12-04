import { color, size } from "@shared/config";
import { ContentPage } from "@widgets/content";
import { TopBarButton } from "@widgets/navigation";
import { ActivityIndicator } from "react-native";
import styled from "styled-components/native";

export const Page = styled(ContentPage)`
  background-color: ${color.dark30};
  padding-bottom: ${size.gap.default}px;
`;

export const Loader = styled(ActivityIndicator).attrs({
	color: color.dark10,
})`
  flex: 1;
`;

export const BagButton = styled(TopBarButton).attrs({
	iconStyle: {
		fontSize: 18,
		color: color.light10,
	},
})`
  align-items: flex-end;
`;
