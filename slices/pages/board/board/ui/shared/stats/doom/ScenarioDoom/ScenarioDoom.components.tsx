import { DoomStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import styled from "styled-components/native";
import { assetsSize } from "../../../../../config";
import { withStat } from "../../../../../lib";
import { StatPickerMemo as StatPicker } from "../../common/StatPicker";

export const BaseContainer = withStat(DoomStatBackground, {
	ratio: gameAssets.doom.ratio,
});

export const Container = styled(BaseContainer)`
  
`;

export const Picker = styled(StatPicker).attrs(({ theme }) => ({
	valueStyle: {
		color: theme.color.doom.dark,
	},
	textStyle: {
		color: theme.color.black,
	},
	stroke: false,
	itemHeight: assetsSize.main,
}))`
  position: absolute;
`;
