import { ChaosBagRevealedToken } from "@modules/chaos-bag/reveal/base/entities/ui";
import { Icon } from "@modules/core/icon/shared/ui";
import { GameText } from "@modules/core/theme/shared/ui";
import { Row } from "@shared/ui";
import type { FC } from "react";
import { View, type ViewProps } from "react-native";
import styled, { type DefaultTheme } from "styled-components/native";

export const Container = styled(View)`
  padding-top: ${({ theme }) => theme.size.gap.default}px
`;

export const Table = styled(View)`
  flex: 1;
`;

type TrProps = ViewProps & {
	last?: boolean;
};

export const Tr: FC<TrProps> = styled(Row)`
  ${({ last, theme }: TrProps & { theme: DefaultTheme }) =>
		!last &&
		`
    border-bottom-width: 1px;
    border-bottom-color: ${theme.color.title};
  `}
`;

export const Option = styled(Row)`
  align-items: center;
  gap: ${({ theme }) => theme.size.gap.small}px;
  padding: 5px 0px;
`;

export const CheckIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.text};
`;

export const Vr = styled(View)`
  width: 1px;
`;

type TdProps = ViewProps & {
	width?: number;
};

export const Td: FC<TdProps> = styled(View)`
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.size.gap.small}px ${({ theme }) => theme.size.gap.small}px;
  ${({ width }: TdProps) => width && `width: ${width}px;`}
`;

export const Token = styled(ChaosBagRevealedToken)`
`;

export const Text = styled(GameText).attrs({
	componentStyles: {
		icon: {
			top: -1,
			fontSize: 16,
		},
	},
})`
`;

export const Effect = styled(Td)`
  padding-left: ${({ theme }) => theme.size.gap.default}px;
  padding-right: 0px;
  gap: ${({ theme }) => theme.size.gap.small}px;
  flex: 1;
`;
