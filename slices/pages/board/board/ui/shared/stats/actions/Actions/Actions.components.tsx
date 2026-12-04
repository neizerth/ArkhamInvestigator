import { ActionStatBackground } from "@modules/core/theme/shared/ui";
import { color, gameAssets, size } from "@shared/config";
import { Value } from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../../config";
import { withStat } from "../../../../../lib";
import { BaseStatPicker, type DefinedBaseStatPickerProps } from "../../common";
import { StatPickerMemo as StatPicker } from "../../common/StatPicker";
import { SpecialActions } from "../special/SpecialActions";

const BaseBackground = withStat(ActionStatBackground, {
	height: assetsSize.action,
	ratio: gameAssets.action.ratio,
});

export const Background = styled(BaseBackground)`
  align-items: stretch;
  position: relative;
`;

export const Container = styled(View)`
  padding-top: ${size.gap.xl}px;
`;

export const Content = styled(View)`
  position: relative;
  align-items: center;
  justify-content: center;
  flex: 1;
`;

export const Special = styled(SpecialActions)`
  position: absolute;
  bottom: 10px;
  left: 90px;
`;

export const BaseActions: FC<DefinedBaseStatPickerProps> = styled(
	BaseStatPicker,
).attrs({
	statType: "actions",
	valueStyle: {
		color: color.action,
		fontSize: 42,
	},
	itemHeight: assetsSize.main,
	contentContainerStyle: {
		position: "absolute",
		zIndex: 1,
		right: -20,
		top: -10,
	},
	gap: 5,
})`
`;

export const DiffValue = styled(Value)`
  font-size: 30px;
  color: ${color.action};
`;

export const Picker = styled(StatPicker).attrs({
	valueStyle: {
		color: color.action,
	},
	itemHeight: assetsSize.action + 5,
})`
	position: absolute;
	z-index: 2;
`;
