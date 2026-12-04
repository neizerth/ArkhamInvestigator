import { Picker } from "@modules/core/control/entities/picker/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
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

export const Difficulty = styled(Value).attrs(({ theme }) => ({
	strokeStyle: {
		color: theme.color.dark30,
	},
}))`
  font-size: 50px;
  width: 60px;
`;

export const Compare = styled(TouchableOpacity)`
  position: absolute;
  z-index: 1;
  top: -25px;
  left: -27px;
  padding: ${({ theme }) => theme.size.gap.default}px;
`;

export const CompareSymbol = styled(UnscaledText)`
  color: ${({ theme }) => theme.color.white};
  font-size: 30px;
`;
