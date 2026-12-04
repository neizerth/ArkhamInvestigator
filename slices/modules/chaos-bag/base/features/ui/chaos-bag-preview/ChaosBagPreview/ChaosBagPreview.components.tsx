import { BlessCurseControl } from "@modules/chaos-bag/base/entities/ui";
import { ContextModal } from "@modules/core/modal/shared/base/ui";
import { Button } from "@shared/ui";
import { Row, Text, TextView } from "@shared/ui";
import type { FC } from "react";
import { Dimensions, View, type ViewProps } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import styled, { css } from "styled-components/native";
import { ChaosBagPreviewToken } from "../ChaosBagPreviewToken";

const screen = Dimensions.get("screen");

export const Container = styled(ContextModal).attrs(({ theme }) => ({
	contentStyle: {
		backgroundColor: theme.color.dark30,
		gap: theme.size.gap.small,
	},
}))`
  flex: 1;
`;

export const Content = styled(View)`
  min-height: 90px;
  justify-content: flex-end;
`;

export const BlessCurse = styled(BlessCurseControl)`
  padding-top: ${({ theme }) => theme.size.gap.small}px;
`;

type SealedProps = ViewProps & {
	only?: boolean;
};

export const Sealed: FC<SealedProps> = styled(View)`
  ${({ only }: SealedProps) =>
		!only &&
		css`
    padding-top: ${({ theme }) => theme.size.gap.small}px;
  `}
`;

const maxHeight = Math.min(screen.height - 490, 250);

export const List: typeof FlatList = styled(FlatList).attrs({
	contentContainerStyle: {
		alignItems: "center",
	},
})`
  padding-bottom: ${({ theme }) => theme.size.gap.default}px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.color.dark20};

  max-height: ${maxHeight}px;
`;

export const Token = styled(ChaosBagPreviewToken)`
  
`;

export const TokenRow = styled(Row)`
  justify-items: center;
`;

export const Title = styled(Text)`
  text-align: center;
`;

export const Hint = styled(TextView)`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.size.gap.small}px;
`;

export const RevealButton = styled(Button).attrs(({ theme }) => ({
	textStyle: {
		fontSize: theme.font.size.small,
	},
}))`
  margin: ${({ theme }) => theme.size.gap.default}px auto 0px;
  border: 0px solid ${({ theme }) => theme.color.dark10};
  border-top-width: 1px;
`;
