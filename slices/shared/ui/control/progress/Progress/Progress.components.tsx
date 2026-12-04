import { View } from "react-native";
import styled from "styled-components/native";
import { color } from "../../../../config";
export const Container = styled(View)`
  width: 200px;
  height: 1px;
  background-color: ${color.dark30};
`;

export const Value = styled(View)`
  flex: 1;
  background-color: ${color.dark10};
`;
