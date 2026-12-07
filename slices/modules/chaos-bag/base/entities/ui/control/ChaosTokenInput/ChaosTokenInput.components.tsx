import {
	ChaosTokenCounter,
	ChaosTokenPreview,
} from "@modules/chaos-bag/base/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { NumericControl, Row } from "@shared/ui";
import styled, { css } from "styled-components/native";

export const Token = styled(ChaosTokenPreview)`
  
`;

export const Button = styled(TouchableOpacity)`
	
`;

export const Content = styled(Row)<{ vertical?: boolean; showValue?: boolean }>`
	gap: ${({ theme }) => theme.size.gap.small}px;
	align-items: center;
	${({ vertical, theme }) =>
		vertical &&
		css`
		flex-direction: column;
		flex: 1;
		top: -${theme.font.size.default}px;
		justify-content: center;
	`}
`;

export const Value = styled(ChaosTokenCounter)`

`;

export const Control = styled(NumericControl).attrs(({ theme }) => ({
	buttonStyle: {
		// backgroundColor: "#D6CFB9",
		backgroundColor: "transparent",
		width: 40,
		height: 48,
	},
	textStyle: {
		// color: color.text,
		color: theme.color.light10,
	},
	minTextStyle: {
		color: theme.color.dark10,
	},
	maxTextStyle: {
		color: theme.color.dark10,
	},
}))`
	gap: 0px;
`;
