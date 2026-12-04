import { AutoFail, AutoSuccessThin } from "@modules/chaos-bag/base/shared/ui";
import type { SkillType } from "@shared/model";
import { Row, Text } from "@shared/ui";
import {
	Value as BaseValue,
	type ValueProps as BaseValueProps,
} from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled, { css } from "styled-components/native";

export const Container = styled(View)`
  padding-top: 7px;
`;

export const Content = styled(Row)`
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const Group = styled(Row)`
  position: relative;
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const Modifier = styled(View)`

`;

export const Strikethrough = styled(View)`
  position: absolute;
  z-index: 2;
  bottom: 0px;
  right: 2px;
  width: 100%;
  height: 1px;
  background-color: red;
  transform: rotate(-35deg);
`;

type ValueProps = BaseValueProps & {
	skillType?: SkillType;
};

export const Value: FC<ValueProps> = styled(BaseValue).attrs({
	scale: false,
})`
  font-size: 22px;
  ${({ skillType }: ValueProps) =>
		skillType &&
		css`
    color: ${({ theme }) => theme.color.skill[skillType].light}
  `}
`;

export const Difficulty = styled(BaseValue).attrs(({ theme }) => ({
	textStyle: {
		color: theme.color.text,
	},
}))`
  font-size: 22px;
`;

export const Sign = styled(Text)`
  font-size: 22px;
  line-height: 22px;
  top: 2px;
  color: ${({ theme }) => theme.color.text};
`;

export const Result = styled(View)`
  width: 30px;
`;

export const Success = styled(AutoSuccessThin)`
  left: -6px;
  height: 42px;
`;

export const Fail = styled(AutoFail)`
  font-size: 32px;
	line-height: 40px;
	width: 40px;
`;
