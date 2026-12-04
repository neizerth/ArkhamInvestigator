import { IconButton } from "@shared/ui";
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

export const UpkeepControl = styled(IconButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 20,
		lineHeight: 20,
		color: theme.color.title,
	},
}))`
  padding: ${({ theme }) => theme.size.gap.small}px;
`;
