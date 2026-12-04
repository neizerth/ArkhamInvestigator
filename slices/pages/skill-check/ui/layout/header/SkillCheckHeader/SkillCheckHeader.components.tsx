import { IconButton } from "@shared/ui";

import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row as BaseRow, Icon, UnscaledText } from "@shared/ui";
import type { FC } from "react";
import { View, type ViewProps } from "react-native";
import styled, { css } from "styled-components/native";
import { skillCheckColor } from "../../../../config";
import TopRule from "./images/rule-top.svg";

export const Container = styled(View)`
  padding: ${({ theme }) =>
		`${theme.statusBarHeight + (theme.platform.iosGestureControl ? theme.size.gap.default : 0)}px ${theme.size.gap.default}px 0`};
`;

type ContentProps = ViewProps & {
	border?: boolean;
};
export const Content: FC<ContentProps> = styled(View)`
  align-items: center;
  position: relative;
  ${({ border }: ContentProps) =>
		border &&
		css`
    border-bottom-width: 1px;
    border-bottom-color: ${skillCheckColor.border};
  `}
`;

export const Controls = styled(View)`
  position: relative;
  width: 100%;
  align-items: center;
  justify-content: center;
  z-index: 2;
`;

export const StatType = styled(TouchableOpacity)`
  position: absolute;
  z-index: 10;
  left: 50%;
  width: 40px;
  margin-left: -20px;
  bottom: 0;
  top: 5px;
  align-items: center;
`;

export const Rule = styled(TopRule).attrs({
	height: 40,
	width: 290,
})`
    margin-top: -15px;
    height: 40px;
  `;

export const Stat = styled(Icon)`
  font-size: 30px;
  color: ${skillCheckColor.checkIcon};
`;

export const Difficulty = styled(UnscaledText)`
  position: absolute;
  left: 43px;
  top: ${({ theme }) => (theme.platform.ios ? "0px" : "15px")};
  width: 50px;
  font-size: 20px;
  color: ${skillCheckColor.checkIcon};
  font-family: ${({ theme }) => theme.fontFamily.Copasetic.regular};
`;

export const Row = styled(BaseRow)`
  width: 100%;
  justify-content: space-between;
  align-items: center;
`;

export const HistoryActions = styled(BaseRow)`
  align-items: center;
`;

export const Button = styled(IconButton).attrs(({ theme }) => ({
	iconStyle: {
		color: theme.color.light15,
		fontSize: 20,
	},
}))`
    
  `;
