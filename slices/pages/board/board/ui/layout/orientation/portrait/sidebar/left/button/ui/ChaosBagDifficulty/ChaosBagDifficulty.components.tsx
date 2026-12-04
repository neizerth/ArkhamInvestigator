import { Alegreya } from "@assets/fonts";
import { Icon } from "@modules/core/icon/shared/ui";
import { Row, Text, Value } from "@shared/ui";
import type { FC } from "react";
import type { TextProps } from "react-native";
import styled, { css } from "styled-components/native";
import { assetsSize } from "../../../../../../../../../config";
import {
	StatPicker,
	type StatPickerProps,
} from "../../../../../../../../shared";

export const Container = styled(Row)`
  position: relative;
  width: 42px;
`;

export const FixedValue = styled(Value)`
  color: ${({ theme }) => theme.color.resource};
  font-size: 21px;
`;

export const Wild = styled(Icon)`
  position: absolute;
  left: -10px;
  top: -18px;
  color: ${({ theme }) => theme.color.white};
  font-size: 20px;
`;

type PickerProps = StatPickerProps & {
	position: "top" | "bottom";
};

export const Picker: FC<PickerProps> = styled(StatPicker).attrs(
	({ theme }) => ({
		valueStyle: {
			color: theme.color.resource,
			fontSize: 42,
		},
		itemHeight: assetsSize.main,
	}),
)`
  position: absolute;
  z-index: 2;
  right: 0px;
  top: -9px;
  ${({ position }: PickerProps) =>
		position === "top" &&
		css`
      top: -35px;
    `}
`;

const InfoView = styled(Row)`
  position: absolute;
  z-index: 2;
  align-items: center;
  justify-content: center;
`;

export const DifficultyView = styled(InfoView)`
  top: -8px;
  left: 2px;
  gap: 5px;
`;

export const SkillValueView = styled(InfoView)`
  bottom: 1px;
  left: 2px;
  gap: 2px;
`;

type CharacterProps = TextProps & {
	last?: boolean;
};

export const Character: FC<CharacterProps> = styled(Text)`
  font-family: ${Alegreya.bold};
  font-size: 28px;
  line-height: 28px;
  ${({ last }: CharacterProps) =>
		last &&
		css`
			top: -2px;
		`}
`;
