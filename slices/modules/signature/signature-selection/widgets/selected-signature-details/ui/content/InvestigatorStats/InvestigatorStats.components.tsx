import { HealthValue, SanityValue } from "@modules/board/base/entities/base/ui";
import { size } from "@shared/config";
import { Row } from "@shared/ui";
import styled from "styled-components/native";

export const Container = styled(Row)`
  gap: ${size.gap.small}px;
`;

export const Health = styled(HealthValue)`
  
`;

export const Sanity = styled(SanityValue)`
  
`;
