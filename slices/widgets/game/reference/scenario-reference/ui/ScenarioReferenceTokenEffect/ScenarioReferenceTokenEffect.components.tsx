import { ChaosTokenOption } from "@modules/chaos-bag/base/features/ui";
import { Icon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row } from "@shared/ui";
import type { FC } from "react";
import type { ViewProps } from "react-native";
import { View } from "react-native";
import styled, { css } from "styled-components";
import { refPx as upx } from "../../lib";
import { ScenarioReferenceEffectText } from "../ScenarioReferenceEffectText";
import { ScenarioReferenceToken } from "../ScenarioReferenceToken";

export const Container = styled(View)`
  
`;

export const Content = styled(Row)`
  gap: ${upx(2)};
  align-items: center;
  width: 100%;
`;

export const Token = styled(ScenarioReferenceToken)`
  
`;

export const TokenGroup = styled(View)`
  gap: ${upx(1.5)};
  padding-right: ${upx(2)};
  border-right-color: rgba(175, 164, 146, 0.7);
  border-right-width: ${upx(0.5)};
`;

export const Effect = styled(TouchableOpacity)`
  flex-direction: row;
  position: relative;
  flex: 1;
`;

export const EffectContent = styled(View)`
  flex: 1;
`;
export const Text = styled(ScenarioReferenceEffectText)`
`;

type ExpandProps = ViewProps & {
	open?: boolean;
};

export const Expand: FC<ExpandProps> = styled(View)<ExpandProps>`
  justify-content: center;
  width: 10px;
  ${({ open }) =>
		open &&
		css`
    transform: rotate(180deg);
  `}
`;

export const ExpandIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.text};
  font-size: 10px;
`;

export const Options = styled(View)`
  padding-top: ${upx(2)};
  gap: ${upx(1)};
  padding-right: ${upx(4)};
  padding-left: ${upx(10)};
`;

export const OptionContainer = styled(View)`

`;

export const Option = styled(ChaosTokenOption).attrs(({ theme }) => ({
	controlStyle: {
		color: theme.color.text,
	},
}))`
`;

export const OptionText = styled(Text).attrs({
	align: "right",
})`
`;
