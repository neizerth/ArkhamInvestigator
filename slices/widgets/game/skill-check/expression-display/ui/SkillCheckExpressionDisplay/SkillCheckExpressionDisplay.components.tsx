import { Icon } from "@modules/core/icon/shared/ui";
import { Row, TextView } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  justify-content: center;
  position: relative;
`;

export const Text = styled(TextView)`
  
`;

export const Expression = styled(Row)`
`;

export const OldValue = styled(TextView)`
  color: ${({ theme }) => theme.color.dark20};
`;

export const Value = styled(TextView)`
  color: ${({ theme }) => theme.color.text};
`;

export const Wrapper = styled(View)`
  position: relative;
`;

export const Odds = styled(Text)`
  position: absolute;
  bottom: 19px;
  right: 0px;
  height: ${({ theme }) => theme.font.size.default}px;
  width: 35px;

  color: ${({ theme }) => theme.color.text};
  font-size: ${({ theme }) => theme.font.size.small}px;
  text-align: right;
`;

export const Greater = styled(TextView)`
  color: #198754;
`;

export const Lower = styled(TextView)`
  color: #dc3545;
`;

export const Stat = styled(Icon)`
`;
