import { HealthValue, SanityValue } from "@modules/board/base/entities/base/ui";
import { Row } from "@shared/ui";
import styled from "styled-components/native";

export const Container = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const Health = styled(HealthValue)`
  
`;

export const Sanity = styled(SanityValue)`
  
`;
