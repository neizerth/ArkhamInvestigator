import { ChaosToken } from "@modules/chaos-bag/base/shared/ui";
import { Row } from "@shared/ui";
import styled from "styled-components/native";

export const Container = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px;
  padding: ${({ theme }) => theme.size.gap.default}px ${({ theme }) => theme.size.gap.small}px;
  flex-wrap: wrap;
`;

export const Token = styled(ChaosToken)`
  
`;
