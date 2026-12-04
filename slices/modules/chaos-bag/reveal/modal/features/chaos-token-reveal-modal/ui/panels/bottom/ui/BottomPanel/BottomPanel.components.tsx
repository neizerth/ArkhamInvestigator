import { Icon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { DescriptionPanel } from "../DescriptionPanel";
import { RevealMoreChaosOdds } from "../RevealMoreChaosOdds";
import { TokenEffectSwitch } from "../TokenEffectSwitch";

export const Container = styled(View)`
  margin: 0px -20px;
  gap: 10px;
`;

export const Actions = styled(Row)`
  padding: 0 ${({ theme }) => theme.size.gap.default}px;
  justify-content: space-between;
`;

export const ReturnIcon = styled(Icon)`
  position: absolute;
  left: -10px;
  font-size: 60px;
  line-height: 60px;
  color: #FFFBF2;
`;

export const ReturnAllIcon = styled(ReturnIcon)`
  position: absolute;
  left: 8px;
  top: 7px;
  font-size: 25px;
  line-height: 25px;
  color: ${({ theme }) => theme.color.text};
`;

export const ReturnFillIcon = styled(Icon)`
  position: absolute;
  font-size: 40px;
  line-height: 40px;
  color: #FB4135;
`;

export const Action = styled(TouchableOpacity)`
  width: 40px;
  height: 40px;
  border-radius: 40px;
  position: relative;
  justify-content: center;
  align-items: center;
  position: relative;
`;

export const Return = styled(Action)`
  background-color: #D6CFB9;
`;

export const RevealMore = styled(Action)`
  border: 1px dashed ${({ theme }) => theme.color.light10};

  background-color: rgba(0, 0, 0, 0.2);
`;

export const RevealMoreIcon = styled(Icon)`
  position: absolute;
  left: -5px;
  font-size: 50px;
  line-height: 50px;
  color: ${({ theme }) => theme.color.light20};
`;

export const Description = styled(DescriptionPanel)`
`;

export const EffectSwitch = styled(TokenEffectSwitch)`
  
`;

export const ChaosOddsValue = styled(RevealMoreChaosOdds)`
  position: absolute;
  right: -15px;
  top: 35px;
`;
