import { Icon as BaseIcon, Row } from "@shared/ui";
import { IconButton, type IconButtonProps } from "@shared/ui";
import styled, { css } from "styled-components/native";

export const Container = styled(Row)`
  
`;

export const Icon = styled(BaseIcon)`
  font-size: 28px;
  color: ${({ theme }) => theme.color.white};
`;

export const Button = styled(IconButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 28,
		lineHeight: theme.platform.ios ? 30 : 32,
		color: theme.color.white,
		textShadowColor: "rgba(0, 0, 0, 0.3)",
		textShadowOffset: { width: 0, height: 0 },
		textShadowRadius: 5,
	},
}))`
  width: 48px;
  height: 48px;
  justify-content: center;
  align-items: center;
  ${({ disabled }: IconButtonProps) =>
		disabled &&
		css`
    opacity: 0.5;
  `};
`;
