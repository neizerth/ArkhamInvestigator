import { SanCn, TeutonicRU, ViaodaLibre } from "@assets/fonts";
import { Arkhamic, FZLiBian } from "@assets/fonts";

import { withLocale } from "@modules/core/i18n/shared/lib";
import type { PrimaryButtonSize } from "@shared/ui";
import type { FC } from "react";
import type { TextProps as BaseTextProps } from "react-native";
import styled, { css } from "styled-components/native";

const zhText = {
	fontFamily: FZLiBian.regular,
};

export const BaseText = withLocale({
	style: (theme) => ({
		default: {
			fontFamily: Arkhamic.regular,
			color: theme.color.light10,
		},
		ru: {
			fontFamily: TeutonicRU.regular,
		},
		ko: {
			fontFamily: SanCn.bold,
		},
		vi: {
			fontFamily: ViaodaLibre.regular,
		},
		zh: zhText,
		"zh-cn": zhText,
	}),
});

const fontScale: Record<PrimaryButtonSize, number> = {
	default: 1,
	small: 0.6,
};

type TextProps = BaseTextProps & {
	size?: PrimaryButtonSize;
};

export const Text: FC<TextProps> = styled(BaseText)`
  ${({ size = "default" }: TextProps) => css<TextProps>`
    font-size: ${({ theme }) => theme.font.size.xxl * fontScale[size]}px;
  `}
`;
