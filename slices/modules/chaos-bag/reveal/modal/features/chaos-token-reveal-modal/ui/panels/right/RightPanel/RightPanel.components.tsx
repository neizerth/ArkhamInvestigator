import { IconNumber, type IconNumberProps } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Text } from "@shared/ui";
import { View } from "react-native";
import styled, { css } from "styled-components/native";
import { DifficultyControl } from "../DifficultyControl";
import { SkillCheckResult } from "../SkillCheckResult";

export const Container = styled(View)`

`;

export const Content = styled(View)`
  padding: ${({ theme }) => theme.size.gap.small}px 0;
  flex: 1;
  justify-content: space-between;
  align-items: flex-start;
`;

const ValueSymbol = styled(Text)`
  position: absolute;
  top: -7px;
  left: -10px;
  color: ${({ theme }) => theme.color.white};
  font-size: 25px;
`;

export const CompareSymbol = styled(ValueSymbol)`

`;

export const ResultSymbol = styled(ValueSymbol)`
  left: -12px;
  top: 20px;
`;

export const Item = styled(View)`
  padding-top: ${({ theme }) => theme.size.gap.medium}px;
  justify-content: center;
  align-items: center;
  position: relative;
`;

const valueFontSize: Record<number, number> = {
	1: 50,
	2: 50,
	3: 30,
	4: 28,
};

export const Button = styled(TouchableOpacity)`
  
`;

export const Value = styled(IconNumber).attrs(({ theme }) => ({
	stroke: true,
	strokeStyle: {
		color: theme.color.text,
	},
}))`
  color: ${({ theme }) => theme.color.white};
  min-width: 38px;
  ${({ value }: IconNumberProps) => css`
    font-size: ${valueFontSize[value.toString().length] || 25}px;
  `}
`;

export const DifficultyPicker = styled(DifficultyControl)`
  margin-top: -12px;
  margin-left: 2px;
`;

export const Result = styled(SkillCheckResult)`
  width: 100%;
`;
