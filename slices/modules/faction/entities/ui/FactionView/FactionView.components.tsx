import { ThemeFactionFontIcon } from "@modules/core/theme/shared/ui";
import { getFactionColor } from "@modules/faction/shared/lib";
import { color, size } from "@shared/config";
import type { PropsWithFaction } from "@shared/model";
import { View, type ViewProps } from "react-native";
import styled, { css } from "styled-components/native";

export type ContainerProps = ViewProps &
	PropsWithFaction & {
		colored?: boolean;
		light?: boolean;
		selected?: boolean;
	};

export const Container = styled(View)<ContainerProps>`
  border-radius: ${size.borderRadius.default}px;
  justify-content: center;
  align-items: center;
  border-width: 1px;
  border-color: ${color.dark10};
  ${(props) => css<ContainerProps>`
    border-color: ${getFactionColor(props)};
  `}
  ${({ selected, ...props }) =>
		selected &&
		css<ContainerProps>`
    background-color: ${getFactionColor({
			...props,
			alpha: 0.3,
		})};
  `}
`;

export const Icon: typeof ThemeFactionFontIcon = styled(ThemeFactionFontIcon)`
`;
