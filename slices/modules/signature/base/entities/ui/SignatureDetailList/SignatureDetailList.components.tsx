import { Icon, type IconProps } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import type { PropsWithFaction } from "@modules/faction/shared/model";
import { factionColor } from "@shared/config";
import { Radio, Text } from "@shared/ui";
import type { FC } from "react";
import { type TextProps, View } from "react-native";
import styled, { css } from "styled-components/native";

export const Container = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Item = styled(TouchableOpacity)`
  flex-direction: row;
  gap: ${({ theme }) => theme.size.gap.default}px;

  padding: ${({ theme }) => theme.size.gap.small}px;
  align-items: center;
`;

export const Control = styled(Radio)`

`;

type ContentProps = PropsWithFaction & {
	selected: boolean;
};

const selectedProps = css<ContentProps>`
   ${({ faction, selected }: ContentProps) =>
			selected &&
			css`
    color: ${factionColor[faction].darkColor};
  `}
`;

export const IconContainer = styled(View)`
  width: 30px;
  justify-content: center;
  align-items: center;
`;

type PackIconProps = IconProps & ContentProps;

export const PackIcon: FC<PackIconProps> = styled(Icon)`
  font-size: 24px;
  line-height: 24px;
  color: ${({ theme }) => theme.color.gray20};

  ${selectedProps};
`;

type TitleProps = TextProps & ContentProps;
export const Title: FC<TitleProps> = styled(Text)`
  ${selectedProps};
`;
