import { Picker as BasePicker } from "@modules/core/control/entities/picker/ui";
import { IconNumber } from "@modules/core/icon/shared/ui";
import { ActionStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import styled from "styled-components/native";
import { VALUE_HEIGHT } from "../../config";

export const Container = styled(ActionStatBackground)`
  width: ${VALUE_HEIGHT * gameAssets.action.ratio}px;
  height: ${VALUE_HEIGHT}px;
`;

export const Value = styled(IconNumber).attrs(({ theme }) => ({
	stroke: true,
	contentContainerStyle: {
		flex: 0,
	},
	strokeStyle: {
		color: theme.color.action,
	},
}))`
    font-size: 24px;
    color: white;
  `;

export const Picker = styled(BasePicker).attrs({
	itemHeight: 30 + 5,
})`
		position: absolute;
		z-index: 10;
	`;
