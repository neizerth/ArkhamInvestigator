import { Alegreya } from "@assets/fonts";
import { Slider as BaseSlider, Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
  padding: ${({ theme }) => theme.size.gap.default}px ${({ theme }) => theme.size.gap.small}px;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Slider = styled(BaseSlider)`
  
`;

export const Label = styled(Text)`
  font-family: ${Alegreya.italic};
  font-size: ${({ theme }) => theme.font.size.small}px;
`;
