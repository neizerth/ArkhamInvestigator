import { SanityStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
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
	padding-top: ${({ theme }) => theme.size.gap.xl}px;
	position: relative;
`;

export const Value = styled(UI.Value)`
  color: ${({ theme }) => theme.color.sanity};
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
	border: 1px solid ${({ theme }) => theme.color.sanity};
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
).attrs(({ theme }) => ({
	statType: "sanity",
	valueStyle: {
		color: theme.color.sanity,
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
}))`
`;

export const Picker = styled(StatPicker).attrs(({ theme }) => ({
	valueStyle: {
		color: theme.color.sanity,
	},
	itemHeight: assetsSize.main,
}))`
    position: absolute;
    z-index: 1;
  `;
