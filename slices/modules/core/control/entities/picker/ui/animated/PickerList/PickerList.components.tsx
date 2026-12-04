import { View } from "react-native";
import styled from "styled-components/native";
import { type BaseList, BaseListMemo } from "../BaseList";

export const Container = styled(View)`
  overflow: hidden;
`;

export const List: typeof BaseList = styled(BaseListMemo)`

`;

export const Content = styled(View)`
  position: relative;
`;

export const ItemContainer = styled(View)`
  justify-content: center;
  align-items: center;
`;
