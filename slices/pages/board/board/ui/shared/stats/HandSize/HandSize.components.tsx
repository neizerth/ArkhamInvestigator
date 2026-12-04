import { HandSizeStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import * as UI from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../config";
import { withStat } from "../../../../lib";
import { BaseStatPicker, type DefinedBaseStatPickerProps } from "../common";
import { StatPickerMemo as StatPicker } from "../common/StatPicker";

export const BaseContainer = withStat(HandSizeStatBackground, {
	height: assetsSize.main,
	ratio: gameAssets.handSize.ratio,
});

export const Content = styled(BaseContainer)`
`;

export const Container = styled(View)`
  position: relative;
	padding-top: ${({ theme }) => theme.size.gap.xxl}px;
	padding-bottom: ${({ theme }) => theme.size.gap.default}px;
	min-width: ${assetsSize.main}px;
	align-items: center;
`;

export const Value = styled(UI.Value)`
  color: ${({ theme }) => theme.color.handSize};
`;

export const BaseHandSize: FC<DefinedBaseStatPickerProps> = styled(
	BaseStatPicker,
).attrs(({ theme }) => ({
	statType: "handSize",
	valueStyle: {
		color: theme.color.handSize,
		fontSize: 42,
	},
	itemHeight: assetsSize.main,
	contentContainerStyle: {
		position: "absolute",
		zIndex: 2,
		right: -10,
		top: -5,
	},
	gap: 5,
}))`
`;

export const Picker = styled(StatPicker).attrs(({ theme }) => ({
	valueStyle: {
		color: theme.color.handSize,
	},
	itemHeight: assetsSize.main,
}))`
    position: absolute;
    z-index: 1;
  `;
