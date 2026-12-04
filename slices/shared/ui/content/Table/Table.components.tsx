import { View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import styled from "styled-components/native";
import { Row } from "../../grid";
import { Text } from "../typography";

export const Container = styled(View)`
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const TFlatBody: typeof FlatList = styled(FlatList)`
`;

export const TBody = styled(View)`
`;

export const THead = styled(View)`

`;

export const TR = styled(Row)`
  flex: 1;
  width: 100%;
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const TD = styled(View)`
`;

export const TH = styled(View)`
`;

export const THContent = styled(Text)`
`;

export const TDContent = styled(Text)`
`;
