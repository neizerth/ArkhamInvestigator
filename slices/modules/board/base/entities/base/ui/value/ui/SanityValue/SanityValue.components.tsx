import { IconNumber } from "@modules/core/icon/shared/ui";
import { SanityStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import { View } from "react-native";
import styled from "styled-components/native";
import { VALUE_HEIGHT } from "../../config";

export const Container = styled(SanityStatBackground)`
  width: ${VALUE_HEIGHT * gameAssets.sanity.ratio}px;
  height: ${VALUE_HEIGHT}px;
`;

export const Value = styled(IconNumber).attrs(({ theme }) => ({
	stroke: true,
	contentContainerStyle: {
		flex: 0,
	},
	strokeStyle: {
		color: theme.color.sanity,
	},
}))`
    font-size: 24px;
    color: white;
  `;

export const Initial = styled(View)`
	position: absolute;
	right: -4px;
	bottom: -10px;
`;

export const InitialValue = styled(Value)`
	font-size: 18px;
`;
