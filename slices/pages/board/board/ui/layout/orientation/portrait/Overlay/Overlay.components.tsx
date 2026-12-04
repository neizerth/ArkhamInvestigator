import { Pressable } from "@modules/core/touch/shared/ui";
import { color } from "@shared/config";
import Animated from "react-native-reanimated";
import styled from "styled-components/native";

export const Container = styled(Animated.View)`
  background-color: ${color.modal.background.dark};
`;

export const Area = styled(Pressable)`
  flex: 1;
`;
