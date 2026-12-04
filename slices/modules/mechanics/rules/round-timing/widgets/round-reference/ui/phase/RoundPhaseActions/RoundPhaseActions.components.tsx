import { IconButton } from "@shared/ui";

import { color, size } from "@shared/config";
import { Row } from "@shared/ui";
import styled from "styled-components/native";
import { StepDoom, StepResources } from "../../step";

export const Container = styled(Row)`
  align-items: center;
`;

export const Doom = styled(StepDoom)`

`;

export const Resources = styled(StepResources)`

`;

export const UpkeepControl = styled(IconButton).attrs({
	iconStyle: {
		fontSize: 20,
		lineHeight: 20,
		color: color.title,
	},
})`
  padding: ${size.gap.small}px;
`;
