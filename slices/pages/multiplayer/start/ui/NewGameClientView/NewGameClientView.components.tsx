import { Button, type ButtonProps, Input } from "@shared/ui";
import { StoreCheckbox } from "@widgets/control/store-checkbox";
import { View } from "react-native";
import styled, { css } from "styled-components/native";

export const Container = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
  padding: ${({ theme }) => theme.size.gap.default}px;
`;

export const CodeInput = styled(Input).attrs({
	autoCapitalize: "none",
})`
  
`;

export const Action = styled(Button)`
  background-color: ${({ theme }) => theme.color.dark20};
  border: 2px solid ${({ theme }) => theme.color.dark20};
  ${({ disabled }: ButtonProps) =>
		disabled &&
		css`
    background-color: transparent;
  `}
`;

export const Checkbox = styled(StoreCheckbox)`
  flex: 1;
`;
