import { Button, Row } from "@shared/ui";
import { ActivityIndicator, View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  
`;

export const Services = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Service = styled(Button)`
  background-color: ${({ theme }) => theme.color.dark20};
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
`;

export const Loading = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.size.gap.large}px 0px ${({ theme }) => theme.size.gap.default}px 0;
`;
