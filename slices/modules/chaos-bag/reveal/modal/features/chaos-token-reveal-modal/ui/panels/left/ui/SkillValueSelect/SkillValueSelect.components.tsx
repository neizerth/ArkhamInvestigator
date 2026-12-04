import { Button, Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
  flex-direction: row;
  align-items: center;
`;

const iconStyle = {
	fontSize: 30,
	lineHeight: 30,
	width: 30,
};

export const Skill = styled(Button).attrs({
	iconStyle,
})`
  color: ${({ theme }) => theme.color.light10};
  background-color: transparent;
`;

export const Toggle = styled(Skill).attrs({
	iconStyle: {
		...iconStyle,
		textAlign: "center",
		width: 40,
	},
})`
  padding: 15px;
`;

export const Menu = styled(Row)`
  position: absolute;
  z-index: 20;
  left: -5px;
  top: 60px;
  background-color: ${({ theme }) => theme.color.black};
  border-radius: 45px;
  padding: 10px;
`;
