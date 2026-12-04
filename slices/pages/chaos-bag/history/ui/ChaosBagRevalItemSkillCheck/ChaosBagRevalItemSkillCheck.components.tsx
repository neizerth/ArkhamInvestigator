import {
	AutoFail as Fail,
	AutoSuccessThin as Success,
} from "@modules/chaos-bag/base/shared/ui";
import { ResultValue as BaseResultValue } from "@modules/chaos-bag/result/shared/ui";
import { IconNumber, StatIcon } from "@modules/core/icon/shared/ui";
import { SignaturePreview } from "@modules/signature/base/entities/ui";
import type { SignaturePreviewProps } from "@modules/signature/base/entities/ui";
import { factionColor } from "@shared/config";
import { Row, Text } from "@shared/ui";
import { View } from "react-native";
import styled, { css } from "styled-components/native";

const RelativeView = styled(View)`
  position: relative;
`;

export const Container = styled(RelativeView)`
  position: relative;
`;

export const Image = styled(SignaturePreview)`
  border-radius: 24px;
  border: 1px solid;
  ${({ faction }: SignaturePreviewProps) => css`
    border-color: ${factionColor[faction].border};
  `}
`;

export const SkillValue = styled(Row)`
  position: absolute;
  bottom: -5px;
  left: -5px;
  align-items: center;
  min-width: 30px;
`;

export const SkillType = styled(Row)`
  position: absolute;
  top: -15px;
  left: -10px;
  align-items: center;
`;

export const Difficulty = styled(Row)`
  position: absolute;
  top: -9px;
  right: -5px;
  align-items: center;
`;

export const Result = styled(Row)`
  position: absolute;
  bottom: -5px;
  right: -5px;
  align-items: center;
`;

export const ResultValue = styled(BaseResultValue)`
  font-size: 20px;
`;

export const DifficultyType = styled(Text)`
  position: relative;
  top: -1px;
`;

export const Value = styled(IconNumber).attrs(({ theme }) => ({
	stroke: true,
	strokeStyle: {
		color: theme.color.text,
	},
}))`
  color: ${({ theme }) => theme.color.white};
  font-size: 20px;
`;

export const SkillTypeIcon = styled(StatIcon)`
  font-size: 24px;
  line-height: 40px;
  color: white;
`;

export const SpecialResult = styled(View)`

`;

export const AutoFail = styled(Fail)`
  line-height: 20px;
  font-size: 20px;
  top: 2px;
`;

export const AutoSuccess = styled(Success)`
  line-height: 35px;
  font-size: 35px;
  top: 8px;
  right: -12px;
`;
