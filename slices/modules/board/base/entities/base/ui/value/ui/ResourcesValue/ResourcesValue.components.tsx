import { IconNumber } from "@modules/core/icon/shared/ui";
import { ResourceStatBackground } from "@modules/core/theme/shared/ui";
import { gameAssets } from "@shared/config";
import styled from "styled-components/native";
import { VALUE_HEIGHT } from "../../config";

export const Container = styled(ResourceStatBackground)`
  width: ${VALUE_HEIGHT * gameAssets.resource.ratio}px;
  height: ${VALUE_HEIGHT}px;
`;

export const Value = styled(IconNumber).attrs(({ theme }) => ({
	stroke: true,
	contentContainerStyle: {
		flex: 0,
	},
	strokeStyle: {
		color: theme.color.resource,
	},
}))`
    font-size: 24px;
    color: white;
  `;
