import { View } from "react-native";
import { Pressable } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import styled from "styled-components/native";

export const List: typeof Animated.FlatList = styled(Animated.FlatList)`
  
`;

export const Container = styled(Pressable)`
  
`;

export const Content = styled(View)`
  position: relative;
`;

export const ItemContainer = styled(View)`
  justify-content: center;
  align-items: center;
`;
