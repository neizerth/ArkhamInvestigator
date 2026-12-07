import { Row } from "@shared/ui";
import styled, { css } from "styled-components/native";
import { ChaosTokenDetails } from "../ChaosTokenDetails";

export const Container = styled(Row)<{ vertical?: boolean }>`
 
  ${({ vertical }) =>
		!vertical &&
		css`
    align-items: center;
    justify-content: center;
  `}
`;

export const Token = styled(ChaosTokenDetails).attrs(({ vertical }) => {
	if (!vertical) {
		return {
			inputStyle: {
				alignItems: "center",
				justifyContent: "center",
			},
		};
	}
	return {};
})`
  flex: 1;
  align-items: center;
`;
