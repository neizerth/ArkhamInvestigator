import { color } from "@shared/config";
import { type DefinedIconButtonProps, IconButton } from "@shared/ui";
import { Row } from "@shared/ui";
import type { FC } from "react";
import styled from "styled-components/native";

export const Container = styled(Row)`
  justify-content: space-between;
  align-items: center;
`;

export const Button = styled(IconButton).attrs({
	iconStyle: {
		color: color.dark30,
		fontSize: 30,
	},
})`
    opacity: 0.8;
  `;

export const ChangeInvestigator = styled(Button)`
	margin-left: -10px;
`;

export const Hide: FC<DefinedIconButtonProps> = styled(Button).attrs({
	icon: "right-arrow",
	iconStyle: {
		color: color.dark30,
		fontSize: 30,
	},
})`
    transform: rotate(90deg);
  `;
