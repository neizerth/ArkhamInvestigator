import { View } from "react-native";
import styled from "styled-components/native";
import { size } from "../../../config";
import { UnscaledText } from "../../behavior/UnscaledText";
import { Row } from "../../grid/Row";

export const Item = styled(Row)`
  padding: ${size.gap.default}px;
  justify-content: space-between;
  align-items: center;
`;

export const ItemText = styled(UnscaledText)`
  
`;

export const Container = styled(View)`
  
`;
