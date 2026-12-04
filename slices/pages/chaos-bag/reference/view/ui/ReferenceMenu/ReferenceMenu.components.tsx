import { Button } from "@shared/ui";
import { Row } from "@shared/ui";
import styled from "styled-components/native";

export const Container = styled(Row)`
  justify-content: space-between;
`;

export const Action = styled(Button).attrs({
	iconStyle: {
		fontSize: 20,
		lineHeight: 20,
	},
})`
  background-color: transparent;
`;

export const Group = styled(Row)`
	
`;
