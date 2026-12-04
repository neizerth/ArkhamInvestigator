import { IconButton } from "@shared/ui";

import { color } from "@shared/config";
import { Row } from "@shared/ui";
import styled from "styled-components/native";

export const Container = styled(Row)`
  justify-content: space-between;
	align-items: center;
	padding: 0px;
`;

export const Button = styled(IconButton).attrs({
	iconStyle: {
		color: color.light10,
		fontSize: 28,
		lineHeight: 28,
	},
})`
	width: 48px;
	height: 48px;
	align-items: center;
`;

export const GoHome = styled(Button).attrs({
	iconStyle: {
		color: color.light10,
		fontSize: 28,
		lineHeight: 30,
		transform: [
			{
				translateX: -3,
			},
		],
	},
})`
	align-items: flex-start;
`;
