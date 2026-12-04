import { Image as BaseImage } from "expo-image";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import styled, { css } from "styled-components/native";

const absoluteFill = css`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
`;
export const Container = styled(View)`
  ${absoluteFill}
`;

export const AnimatedContainer = styled(Animated.View)`
  ${absoluteFill}
`;

export const GrayscaleContainer = styled(AnimatedContainer)`
  ${absoluteFill}
  z-index: 3;
`;

export const Image = styled(BaseImage)`
  z-index: 1;
`;

export const GrayscaleImage = styled(Image)`
`;
