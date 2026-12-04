import { IconButton } from "@shared/ui";
import type { TouchableOpacityProps } from "react-native";
import styled from "styled-components/native";

export type TopBarButtonProps = TouchableOpacityProps & {
	icon?: string;
};

export const TopBarButton = styled(IconButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 20,
		lineHeight: 20,
		color: theme.color.light10,
	},
}))`
	width: 48px;
  height: 48px;
	justify-content: center;
`;
