import { Picker } from "@modules/core/control/entities/picker/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { color, size } from "@shared/config";
import { UnscaledText, Value } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
`;

export const Content = styled(View)`
  border-radius: 15px;
  overflow: hidden;
`;

export const Control: typeof Picker = styled(Picker).attrs({
	gap: 50,
})`
  
`;

export const Difficulty = styled(Value).attrs({
	strokeStyle: {
		color: color.dark30,
	},
})`
  font-size: 50px;
  width: 60px;
`;

export const Compare = styled(TouchableOpacity)`
  position: absolute;
  z-index: 1;
  top: -25px;
  left: -27px;
  padding: ${size.gap.default}px;
`;

export const CompareSymbol = styled(UnscaledText)`
  color: ${color.white};
  font-size: 30px;
`;
