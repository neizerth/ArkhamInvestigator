import { Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  
`;

export const Value = styled(Text)`
  font-size: ${({ theme }) => theme.font.size.default}px;
`;
