import { Button } from "@shared/ui";
import { Text } from "@shared/ui";
import { View } from "react-native";
import styled, { css } from "styled-components/native";

export const Container = styled(View)`
  ${({ theme: { color, size, statusBarHeight } }) => css`
  flex: 1;
  background-color: ${color.black};
  padding: ${size.gap.default}px;
  padding-top: ${statusBarHeight}px;
`}`;

export const Name = styled(Text)`
  
`;

export const Body = styled(View)`
  flex: 1;
`;

export const Content = styled(Text)`

`;

export const Retry = styled(Button)`
  
`;
