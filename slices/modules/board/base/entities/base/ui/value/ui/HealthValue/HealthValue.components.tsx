import { IconNumber, type IconNumberProps } from "@modules/core/icon/shared/ui";
import { HealthStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import { View } from "react-native";
import styled, { css } from "styled-components/native";
import { VALUE_HEIGHT } from "../../config";

export const Container = styled(HealthStatBackground)`
	position: relative;
  width: ${VALUE_HEIGHT * gameAssets.health.ratio}px;
  height: ${VALUE_HEIGHT}px;
`;

export const Value = styled(IconNumber).attrs(({ theme }) => ({
	stroke: true,
	contentContainerStyle: {
		flex: 0,
	},
	strokeStyle: {
		color: theme.color.health,
	},
}))`

	font-size: 24px;
	${({ value = 0 }: IconNumberProps) =>
		value.toString().length > 1 &&
		css`
		font-size: 16px;
	`}
	color: white;
`;

export const Initial = styled(View)`
	position: absolute;
	z-index: -1;
	right: -8px;
	bottom: -10px;
`;

export const InitialValue = styled(Value)`
	font-size: 18px;
`;
