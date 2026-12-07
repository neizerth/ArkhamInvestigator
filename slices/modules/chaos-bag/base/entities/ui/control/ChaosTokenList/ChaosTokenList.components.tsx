import { FlatList } from "react-native-gesture-handler";
import styled, { css } from "styled-components/native";
import { BlessCurseControl } from "../BlessCurseControl";
import { ChaosTokenDetails } from "../ChaosTokenDetails";

type WithVertical = { vertical?: boolean };

export const Container: typeof FlatList = styled(FlatList)`
`;

const itemStyle = css<WithVertical>`
  ${({ vertical }) =>
		!vertical &&
		css`
		  border-top-width: 1px;
      border-top-color: ${({ theme }) => theme.color.dark20};
	`}
`;

export const Item = styled(ChaosTokenDetails)`
  ${itemStyle};
`;

export const BlessCurse = styled(BlessCurseControl)`
  ${itemStyle};
`;

export const Token = styled(ChaosTokenDetails).attrs({
	inputStyle: {
		alignItems: "center",
		justifyContent: "center",
	},
})`
  flex: 1;
  align-items: center;
`;
