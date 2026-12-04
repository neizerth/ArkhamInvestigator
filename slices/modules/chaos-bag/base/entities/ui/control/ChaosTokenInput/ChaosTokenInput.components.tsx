import {
	ChaosTokenCounter,
	ChaosTokenPreview,
} from "@modules/chaos-bag/base/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { color, size } from "@shared/config";
import { NumericControl, Row } from "@shared/ui";
import styled from "styled-components/native";

export const Token = styled(ChaosTokenPreview)`
  
`;

export const TokenButton = styled(TouchableOpacity)`
	
`;

export const Content = styled(Row)`
	gap: ${size.gap.small}px;
	align-items: center;
`;

export const Value = styled(ChaosTokenCounter)`
`;

export const Control = styled(NumericControl).attrs({
	buttonStyle: {
		// backgroundColor: "#D6CFB9",
		backgroundColor: "transparent",
		width: 40,
		height: 48,
	},
	textStyle: {
		// color: color.text,
		color: color.light10,
	},
	minTextStyle: {
		color: color.dark10,
	},
	maxTextStyle: {
		color: color.dark10,
	},
})`
	gap: 0px;
`;
