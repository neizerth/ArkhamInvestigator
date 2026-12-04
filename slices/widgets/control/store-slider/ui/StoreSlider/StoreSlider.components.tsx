import { Alegreya } from "@assets/fonts";
import { font, size } from "@shared/config";
import { Slider as BaseSlider, Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
  border-radius: ${size.borderRadius.default}px;
  padding: ${size.gap.default}px ${size.gap.small}px;
  gap: ${size.gap.default}px;
`;

export const Slider = styled(BaseSlider)`
  
`;

export const Label = styled(Text)`
  font-family: ${Alegreya.italic};
  font-size: ${font.size.small}px;
`;
