import { Alegreya } from "@assets/fonts";
import {
	Icon as BaseIcon,
	type DefinedIconProps,
} from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row, Text } from "@shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`

`;

export const ContentRow = styled(Row)`
  justify-content: space-between;
  align-items: center;
`;

export const Left = styled(Row)`
  align-items: center;
`;

export const Right = styled(Row)`
  align-items: center;
`;

export const Button = styled(TouchableOpacity)`
  width: 48px;
  height: 48px;
  justify-content: center;
  align-items: center;
`;

export const Icon = styled(BaseIcon)`
  font-size: 26px;
  line-height: 26px;
  color: ${({ theme }) => theme.color.gray10};
`;

export const ThemeIcon = styled(Icon)`
  color:rgb(198, 180, 147);
`;

export const InfoIcon: FC<DefinedIconProps> = styled(Icon).attrs({
	icon: "info",
})`
  `;

export const SupportIcon: FC<DefinedIconProps> = styled(Icon).attrs({
	icon: "heart",
})`
  `;

export const Hint = styled(Text)`
  padding-inline: ${({ theme }) => theme.size.gap.large}px;
  font-family: ${Alegreya.italic};
  color: ${({ theme }) => theme.color.gray10};
`;
