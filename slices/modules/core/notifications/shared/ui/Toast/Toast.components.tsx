import { Alegreya } from "@assets/fonts";
import { ChaosToken } from "@modules/chaos-bag/base/shared/ui";
import { GameText } from "@modules/core/theme/shared/ui";
import { factionColor } from "@shared/config";
import type { PropsWithFaction } from "@shared/model";
import { Row } from "@shared/ui";
import { Image, type ImageProps } from "expo-image";
import type { FC } from "react";
import { View, type ViewProps } from "react-native";
import type { ToastType } from "react-native-toast-message";
import styled, { css, type DefaultTheme } from "styled-components/native";

type ContainerProps = ViewProps & {
	type: ToastType;
};

const borderColor = (theme: DefaultTheme): Record<ToastType, string> => ({
	success: theme.color.skill.agility.dark,
	error: theme.color.skill.combat.dark,
	info: theme.color.status.info,
});

export const Token = styled(ChaosToken)`

`;

export const Container: FC<ContainerProps> = styled(View)`
  max-width: 340px;
  min-height: 60px;
  width: 100%;
  justify-content: center;
  background-color: ${({ theme }) => theme.color.dark40};
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
  padding: ${({ theme }) => theme.size.gap.small}px ${({ theme }) => theme.size.gap.default}px;
  border-width: 1px;
  border-left-width: ${({ theme }) => theme.size.gap.small}px;
  ${({ type, theme }: ContainerProps & { theme: DefaultTheme }) => css`
    border-color: ${borderColor(theme)[type]};
  `}
`;

export const Content = styled(Row)`
  flex: 1;
  align-items: center;
  padding: ${({ theme }) => theme.size.gap.small}px;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Body = styled(View)`
  flex: 1;
  justify-content: center;
`;

export const Images = styled(View)`
  position: relative;
`;

type ImageWithFactionProps = ImageProps & Partial<PropsWithFaction>;

const factionBorderStyle = css<ImageWithFactionProps>`
   ${({ faction }: ImageWithFactionProps) => css`
    border: 1px solid ${({ theme }) => (faction ? factionColor[faction].border : theme.color.gray20)};
  `}
`;

export const SourceImage: FC<ImageWithFactionProps> = styled(Image)`
  width: 40px;
  height: 40px;
  border-radius: 40px;
  ${factionBorderStyle};
`;

export const TargetImage: FC<ImageWithFactionProps> = styled(Image)`
  position: absolute;
  bottom: -5px;
  right: -2px;
  width: 25px;
  height: 25px;
  border-radius: 25px;
  ${factionBorderStyle};
`;

export const Text = styled(GameText).attrs({
	componentStyles: {
		icon: {
			top: -2,
			lineHeight: 16,
		},
	},
})`
  color: ${({ theme }) => theme.color.light10};
  font-family: ${Alegreya.regular};
  font-size: ${({ theme }) => theme.font.size.small}px;
`;

export const Text1 = styled(Text)`
  
`;

export const Text2 = styled(Text)`
  
`;
