import { ChaosBagRevealedToken } from "@modules/chaos-bag/reveal/base/entities/ui";
import { Row, Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  padding-top: 7px;
`;

export const Expression = styled(Row)`
  flex-wrap: wrap;
  align-items:
`;

export const Token = styled(ChaosBagRevealedToken)`
  
`;

export const Item = styled(Row)`
  align-items: center;
`;

export const SignView = styled(View)`
`;

export const Sign = styled(Text)`
  color: ${({ theme }) => theme.color.text};
  font-size: 22px;
`;

export const Result = styled(Item)`
  gap: ${({ theme }) => theme.size.gap.small}px;
  justify-content: flex-end;
  padding-right: ${({ theme }) => theme.size.gap.small}px
`;
