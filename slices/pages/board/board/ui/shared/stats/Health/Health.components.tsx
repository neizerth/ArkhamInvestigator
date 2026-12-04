import { HealthStatBackground } from "@modules/core/theme/shared/ui";
import { color, gameAssets, size } from "@shared/config";
import { Value as BaseValue } from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../config";
import { withStat } from "../../../../lib";
import { BaseStatPicker, type DefinedBaseStatPickerProps } from "../common";
import { StatPickerMemo as StatPicker } from "../common/StatPicker";

export const BaseContainer = withStat(HealthStatBackground, {
	ratio: gameAssets.health.ratio,
});

export const Content = styled(BaseContainer)`
`;

export const Container = styled(View)`
  position: relative;
	padding-top: ${size.gap.xl}px;
`;

export const Value = styled(BaseValue)`
  color: ${color.health};
`;

export const Initial = styled(View)`
  position: absolute;
	right: -10px;
	bottom: -12px;
`;

export const InitialSeparator = styled(View)`
  position: absolute;
	left: -12px;
	top: 0px;
	width: 20px;
	height: 3px;
	background-color: white;
	border: 1px solid ${color.health};
	transform: rotate(-60deg);
	border-radius: 3px;
`;

export const InitialValue = styled(Value)`
  font-size: 24px;
`;

export const BaseHealth: FC<DefinedBaseStatPickerProps> = styled(
	BaseStatPicker,
).attrs({
	statType: "health",
	valueStyle: {
		color: color.health,
		fontSize: 42,
	},
	itemHeight: assetsSize.main,
	contentContainerStyle: {
		position: "absolute",
		zIndex: 4,
		right: -25,
		top: -10,
	},
	gap: 5,
})`
`;

export const Additional = styled(Value)`

`;

export const Picker = styled(StatPicker).attrs({
	valueStyle: {
		color: color.health,
	},
	itemHeight: assetsSize.main,
})`
    position: absolute;
    z-index: 1;
  `;
