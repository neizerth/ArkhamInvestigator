import { ChaosTokenMemo as ChaosToken } from "@modules/chaos-bag/base/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row, TextView } from "@shared/ui";
import { View } from "react-native";
import styled, { css } from "styled-components/native";
import { ChaosTokenInput } from "../../ChaosTokenInput";

type WithVertical = { vertical?: boolean };

export const Container = styled(View)`
  padding: ${({ theme }) => theme.size.gap.small}px 0px;
`;

export const Content = styled(Row)<WithVertical>`
  padding: 0px ${({ theme }) => theme.size.gap.small}px;

	border-left-width: 1px;
	border-left-color: ${({ theme }) => theme.color.dark25};

  ${({ vertical }) =>
		vertical
			? css`
          flex: 1;
          flex-direction: column;
        `
			: css`
		      align-items: center;
	      `}
`;

export const Preview = styled(Row)<WithVertical>`
  padding: 0px ${({ theme }) => theme.size.gap.small}px;
  gap: ${({ theme }) => theme.size.gap.small}px;
  flex: 1;
  justify-content: flex-end;
  align-items: center;
  ${({ vertical }) =>
		vertical &&
		css`
		flex-direction: column;
    justify-content: space-between;
	`}
`;

export const Input = styled(ChaosTokenInput)<WithVertical>`
  flex: 1;
  ${({ vertical }) =>
		vertical &&
		css`
		justify-content: space-between;
	`}
`;

export const TokenIcon = styled(ChaosToken)`
  
`;

export const Count = styled(TextView).attrs({
	contentContainerStyle: {
		width: 30,
		justifyContent: "center",
		alignItems: "center",
		paddingBottom: 3,
	},
})`
  font-size: ${({ theme }) => theme.font.size.medium}px;
`;

export const TokenList = styled(Row)<WithVertical>`

  gap: ${({ theme }) => theme.size.gap.small}px;
	${({ vertical, theme }) =>
		vertical &&
		css`
			flex-direction: column;
			gap: ${theme.size.gap.default}px;
		`}
`;

export const Token = styled(TouchableOpacity)`
  
`;
