import { Image } from "expo-image";
import Animated from "react-native-reanimated";
import styled from "styled-components/native";

export const Container = styled(Animated.View)`
  position: relative;
`;

export const Background = styled(Image)`
  position: absolute;
  left: 0;
  top: 0;
`;
