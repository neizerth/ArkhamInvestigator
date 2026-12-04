import { ResourceStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import * as UI from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../../config";
import { withStat } from "../../../../../lib";
import { BaseStatPicker, type DefinedBaseStatPickerProps } from "../../common";
import { StatPickerMemo as StatPicker } from "../../common/StatPicker";

const BaseContent = withStat(ResourceStatBackground, {
	height: assetsSize.resource,
	ratio: gameAssets.resource.ratio,
});

export const Container = styled(View)`
	position: relative;
	margin-top: ${({ theme }) => -theme.size.gap.xxl}px;
	padding-top: ${({ theme }) => theme.size.gap.xxl}px;
	min-width: ${assetsSize.main}px;
	align-items: center;
`;

export const Content = styled(BaseContent)`
	position: relative;
`;

export const Value = styled(UI.Value)`
  color: ${({ theme }) => theme.color.resource};
`;

export const UpkeepResources: FC<DefinedBaseStatPickerProps> = styled(
	BaseStatPicker,
).attrs(({ theme }) => ({
	statType: "upkeepResourcesIncrease",
	valueStyle: {
		color: theme.color.resource,
		fontSize: 42,
	},
	itemHeight: assetsSize.main,
	contentContainerStyle: {
		position: "absolute",
		zIndex: 2,
		right: -10,
		top: -0,
	},
	gap: 5,
}))`
`;

export const Picker = styled(StatPicker).attrs(({ theme }) => ({
	valueStyle: {
		color: theme.color.resource,
	},
	itemHeight: assetsSize.resource,
}))`
	position: absolute
`;
