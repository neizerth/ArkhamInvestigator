import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import type { SkillType } from "@shared/model";
import {
	Value as BaseValue,
	type ValueProps as BaseValueProps,
	NumericControl,
} from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled, { css } from "styled-components/native";

export const Container = styled(View)`
`;

export const Control = styled(NumericControl).attrs(({ theme }) => ({
	buttonStyle: {
		backgroundColor: "transparent",
	},
	textStyle: {
		color: theme.color.title,
	},
	disabledTextStyle: {
		color: theme.color.gray20,
	},
}))`
  
`;

export const Content = styled(TouchableOpacity)`
  position: relative;
  width: 24px;
  align-items: center;
`;

type ValueProps = BaseValueProps & {
	skillType: SkillType;
};

export const Value: FC<ValueProps> = styled(BaseValue)`
  font-size: 22px;
  ${({ skillType }: ValueProps) => css`
    color: ${({ theme }) => theme.color.skill[skillType].light};
  `}
`;
