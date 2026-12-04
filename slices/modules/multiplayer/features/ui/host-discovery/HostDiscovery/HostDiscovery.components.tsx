import { color, size } from "@shared/config";
import { Button, Row } from "@shared/ui";
import { ActivityIndicator, View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  
`;

export const Services = styled(View)`
  gap: ${size.gap.default}px;
`;

export const Service = styled(Button)`
  background-color: ${color.dark20};
`;

export const Loader = styled(ActivityIndicator).attrs({
	color: color.dark10,
})`
`;

export const Loading = styled(Row)`
  gap: ${size.gap.default}px;
  align-items: center;
  justify-content: center;
  padding: ${size.gap.large}px 0px ${size.gap.default}px 0;
`;
