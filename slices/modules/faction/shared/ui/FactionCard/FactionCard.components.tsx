import { factionColor } from "@shared/config";
import type { FC } from "react";
import { View } from "react-native";
import type { TextProps, ViewProps } from "react-native";

import { Alegreya } from "@assets/fonts";
import { Icon as BaseIcon, type IconProps } from "@modules/core/icon/shared/ui";
import { GameText } from "@modules/core/theme/shared/ui/GameText";
import { ThemeFactionFontIcon } from "@modules/core/theme/shared/ui/faction/ThemeFactionFontIcon";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import type { Faction } from "@shared/model";
import type { PropsWithFaction } from "@shared/model/ui";
import { Button, type ButtonProps, Row, ScrollView } from "@shared/ui";
import styled, { css } from "styled-components/native";
import { FactionSVGPattern } from "../FactionSVGPattern";
export type ElementWithFaction<T> = FC<T & PropsWithFaction>;
export type ViewWithFaction = ElementWithFaction<ViewProps>;
export type TextWithFaction = ElementWithFaction<TextProps>;

const getBackgroundColor = (faction: Faction) =>
	factionColor[faction].darkBackground;

export const Background = styled(FactionSVGPattern)`
  position: absolute;
  z-index: 1;
  width: 100%;
  height: 100%;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
`;

export const Container = styled(View)`
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
`;

export const Header: ViewWithFaction = styled(View)`
  ${({ faction }: PropsWithFaction) => css`
    background-color: ${getBackgroundColor(faction)};
  `}
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px ${({ theme }) => theme.size.borderRadius.default}px 0px 0px;
  position: relative;
  overflow: hidden;
  flex-direction: row;
  align-items: center;
  gap: ${({ theme }) => theme.size.gap.medium}px;
  height: 55px;
`;

export const Body: ViewWithFaction = styled(View)`
  flex: 1;
  
  border-radius: 0px 0px ${({ theme }) => theme.size.borderRadius.default}px ${({ theme }) => theme.size.borderRadius.default}px;
  ${({ faction }: PropsWithFaction) => css`
    background-color: ${getBackgroundColor(faction)};
  `}
  padding: 0 2px 2px 2px;
`;

export const Content = styled(View)`
  flex: 1;
  
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
  background-color: ${({ theme }) => theme.color.dark30};
  padding: ${({ theme }) => theme.size.gap.medium}px 0px;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const ScrollContainer = styled(ScrollView)`
  flex: 1;
  padding: 0 ${({ theme }) => theme.size.gap.default}px;
`;

export const Actions = styled(Row)`
  padding: 0 ${({ theme }) => theme.size.gap.default}px;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Action = styled(Button)`
  background-color: ${({ theme }) => theme.color.dark15};
  flex: 1;
`;

type PrimaryActionProps = ButtonProps & PropsWithFaction;

export const PrimaryAction: FC<PrimaryActionProps> = styled(Button)`
  flex: 1;
  position: relative;
  overflow: hidden;
  ${({ faction }: PropsWithFaction) => css`
    background-color: ${getBackgroundColor(faction)};
  `}
`;

export const OKBackground = styled(Background).attrs({
	height: 55,
})`
  position: absolute;
`;

export const Icon = styled(ThemeFactionFontIcon)`
  font-size: 32px;
  line-height: 32px;
  width: 32px;
  color: ${({ theme }) => theme.color.light15};
`;

export type CloseIconProps = Omit<IconProps, "icon">;

export const CloseIcon: FC<CloseIconProps> = styled(BaseIcon).attrs({
	icon: "close",
})`
  font-size: 20px;
  width: 20px;
  color: ${({ theme }) => theme.color.light15};
`;

export const Close = styled(TouchableOpacity)`
  width: 48px;
  height: 48px;
  justify-content: center;
  align-items: center;
`;

export const HeaderContent = styled(View)`
  flex: 1;
  align-items: center;
  flex-direction: row;
  position: relative;
  z-index: 2;
  padding: ${({ theme }) => theme.size.gap.small}px ${({ theme }) => theme.size.gap.medium}px;
  padding-right: 0;
  gap: ${({ theme }) => theme.size.gap.medium}px;
`;

export { View as ScrollContent };

export const HeaderTextContent = styled(View)`
  flex: 1;
  width: 100%;
  padding: ${({ theme }) => theme.size.gap.small}px 0;
`;

const HeaderText = styled(GameText)`
  font-size: ${({ theme }) => theme.font.size.default}px;
  color: ${({ theme }) => theme.color.light15};
`;

export const Title = styled(HeaderText).attrs({
	componentStyles: {
		text: {
			fontFamily: Alegreya.bold,
		},
	},
})`
  font-family: ${Alegreya.bold};
`;

export const Subtitle = styled(HeaderText).attrs({
	componentStyles: {
		text: {
			fontFamily: Alegreya.italic,
		},
	},
})`
  font-family: ${Alegreya.italic};
`;
