import { View } from "react-native";
import styled, { css } from "styled-components/native";
import { TopBarButton } from "../TopBarButton";
import { TopBarTitle } from "../TopBarTitle";

export const Container = styled(View)`
  ${({ theme: { size, safeAreaInsets } }) => css`
  flex-direction: row;
  align-items: center;
  padding: ${safeAreaInsets.top}px ${safeAreaInsets.left + size.gap.default}px ${size.gap.small}px;
  gap: ${size.gap.default}px;
`}`;

export const Placeholder = styled(View)`
  width: 48px;
`;

export const Title = styled(TopBarTitle)`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

export const Back = styled(TopBarButton)`
  align-items: flex-start;
  justify-content: center;
`;
