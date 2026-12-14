import { View } from "react-native";
import styled from "styled-components/native";
import { LandscapeTopBar } from "../LandscapeTopBar";

export const Container = styled(View)`
  position: relative;
  padding: ${({ theme }) => theme.size.gap.default}px;
`;

export const TopBar = styled(LandscapeTopBar)`
`;
