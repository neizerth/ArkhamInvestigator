import {
	IconNumber,
	type IconNumberProps,
	SkillIcon,
	type SkillIconProps,
} from "@modules/core/icon/shared/ui";
import { getMaxBreakpoint } from "@shared/lib";
import type { DeviceBreakpointType } from "@shared/model/features/device";
import type { PropsWithBreakpoint } from "@shared/model/ui";
import { Row } from "@shared/ui";
import type { FC } from "react";
import styled, { css } from "styled-components/native";

type FontSizeRecord = Partial<
	Record<DeviceBreakpointType, Record<"value" | "icon", number>>
>;

const fontSize: FontSizeRecord = {
	defaultSmall: {
		value: 12,
		icon: 13,
	},
	mobileMedium: {
		value: 12,
		icon: 13,
	},
	mobileLarge: {
		value: 16,
		icon: 18,
	},
};

const getFontSize = getMaxBreakpoint(fontSize);

export const Container = styled(Row)`
  justify-content: center;
  align-items: center;
  min-width: 30px;
  min-height: 30px;
  gap: ${({ theme }) => theme.size.gap.small}px;
  background-color: ${({ theme }) => theme.color.dark20};
  padding: 0px ${({ theme }) => theme.size.gap.small}px;
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
`;

export const Value: FC<IconNumberProps & PropsWithBreakpoint> = styled(
	IconNumber,
)`
  color: white;
  ${({ breakpoint }: PropsWithBreakpoint) => css`
    font-size: ${getFontSize(breakpoint).value}px;
  `}
`;

type IconProps = Omit<SkillIconProps, "dark"> & PropsWithBreakpoint;

export const Icon: FC<IconProps> = styled(SkillIcon).attrs({
	dark: true,
})`
  ${({ breakpoint }: PropsWithBreakpoint) => css`
    font-size: ${getFontSize(breakpoint).icon}px;
  `}
`;
