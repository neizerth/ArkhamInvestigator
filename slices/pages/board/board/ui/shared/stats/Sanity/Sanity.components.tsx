import { SanityStatBackground } from "@modules/core/theme/shared/ui";
import { color, gameAssets, size } from "@shared/config";
import * as UI from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../config";
import { withStat } from "../../../../lib";
import { BaseStatPicker, type DefinedBaseStatPickerProps } from "../common";
import { StatPickerMemo as StatPicker } from "../common/StatPicker";

export const BaseContainer = withStat(SanityStatBackground, {
	ratio: gameAssets.sanity.ratio,
});

export const Background = styled(BaseContainer)`

`;

export const Container = styled(View)`
	padding-top: ${size.gap.xl}px;
	position: relative;
`;

export const Value = styled(UI.Value)`
  color: ${color.sanity};
`;

export const Initial = styled(View)`
  position: absolute;
	right: 8px;
	bottom: -12px;
`;

export const InitialSeparator = styled(View)`
  position: absolute;
	left: -12px;
	top: 0px;
	width: 20px;
	height: 3px;
	background-color: white;
	border: 1px solid ${color.sanity};
	transform: rotate(-60deg);
	border-radius: 3px;
`;

export const InitialValue = styled(Value)`
  font-size: 24px;
`;

export const Additional = styled(Value)`
  
`;

export const BaseSanity: FC<DefinedBaseStatPickerProps> = styled(
	BaseStatPicker,
).attrs({
	statType: "sanity",
	valueStyle: {
		color: color.sanity,
		fontSize: 42,
	},
	itemHeight: assetsSize.main,
	contentContainerStyle: {
		position: "absolute",
		zIndex: 4,
		right: 0,
		top: -10,
	},
	gap: 5,
})`
`;

export const Picker = styled(StatPicker).attrs({
	valueStyle: {
		color: color.sanity,
	},
	itemHeight: assetsSize.main,
})`
    position: absolute;
    z-index: 1;
  `;
