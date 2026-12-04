import { ChaosTokenMemo as ChaosToken } from "@modules/chaos-bag/base/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row, TextView } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { ChaosTokenInput } from "../ChaosTokenInput";

export const Container = styled(View)`
  padding: ${({ theme }) => theme.size.gap.small}px 0px;
`;

export const Content = styled(Row)`
  padding: 0px ${({ theme }) => theme.size.gap.small}px;
  align-items: center;
`;

export const Preview = styled(Row)`
  padding: 0px ${({ theme }) => theme.size.gap.small}px;
  gap: ${({ theme }) => theme.size.gap.small}px;
  flex: 1;
  justify-content: flex-end;
  align-items: center;
`;

export const Input = styled(ChaosTokenInput)`
  
`;

export const TokenIcon = styled(ChaosToken)`
  
`;

export const Count = styled(TextView).attrs({
	contentContainerStyle: {
		width: 30,
		justifyContent: "center",
		alignItems: "center",
		paddingBottom: 3,
	},
})`
  font-size: ${({ theme }) => theme.font.size.medium}px;
`;

export const Token = styled(TouchableOpacity)`
  
`;
