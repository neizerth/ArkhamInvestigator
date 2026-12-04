import { PickerMemo as BasePicker } from "@modules/core/control/entities/picker/ui";
import { IconNumber, SkillIcon } from "@modules/core/icon/shared/ui";
import { color } from "@shared/config";
import { Row as BaseRow, Value as BaseValue } from "@shared/ui";
import { Pressable, View } from "react-native";
import styled from "styled-components/native";
import { SkillOdds } from "../SkillOdds";

export const Container = styled(View)`
  position: relative;
`;

export const Row = styled(BaseRow)`
  position: relative;
  align-items: center;
  justify-content: center;
  flex: 1;
`;

export const ValueContainer = styled(View)`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  z-index: 2;
`;

export const Check = styled(Pressable)`
  flex: 1;
  justify-content: stretch;
`;

export const Background = styled(View)`
  position: absolute;
  background-color: rgba(0, 0, 0, 0.1);
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
`;

export const Value = styled(IconNumber)`
  color: ${color.text};
`;

export const ValueDiff = styled(View)`
  position: absolute;
  z-index: 1;
`;

export const Diff = styled(BaseValue)`

`;

export const Picker: typeof BasePicker = styled(BasePicker)`
`;

export const Icon = styled(SkillIcon)`
`;

export const IconContainer = styled(View)`
  z-index: 1;
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  justify-content: center;
`;

export const Odds = styled(SkillOdds)`
  position: absolute;
  top: -20px;
  right: -10px;

`;
