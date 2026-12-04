import { AllyStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import * as UI from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../config";
import { withStat } from "../../../../lib";
import { BaseStatPicker, type DefinedBaseStatPickerProps } from "../common";
import { StatPickerMemo as StatPicker } from "../common/StatPicker";

export const BaseContainer = withStat(AllyStatBackground, {
	height: assetsSize.ally,
	ratio: gameAssets.ally.ratio,
});

export const Content = styled(BaseContainer)`
	top: 2px;
`;

export const Container = styled(View)`
  position: relative;
	min-width: ${assetsSize.ally}px;
	align-items: center;

`;

export const Value = styled(UI.Value)`
  color: ${({ theme }) => theme.color.ally};
`;

export const BaseAllySlots: FC<DefinedBaseStatPickerProps> = styled(
	BaseStatPicker,
).attrs(({ theme }) => ({
	statType: "allySlots",
	valueStyle: {
		color: theme.color.ally,
		fontSize: 42,
	},
	itemHeight: assetsSize.ally,
	contentContainerStyle: {
		position: "absolute",
		zIndex: 2,
		right: -20,
		top: -40,
	},
	gap: 5,
}))`
`;

export const Picker = styled(StatPicker).attrs(({ theme }) => ({
	valueStyle: {
		color: theme.color.ally,
	},
	itemHeight: assetsSize.main,
}))`
    position: absolute;
    z-index: 1;
  `;
