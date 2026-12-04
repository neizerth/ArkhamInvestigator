import { Alegreya } from "@assets/fonts";
import { Icon } from "@modules/core/icon/shared/ui";
import { size } from "@shared/config";
import { NumericControl, Row, Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
`;

export const Title = styled(Text)`
  font-family: ${Alegreya.medium};
  text-align: center;
  padding-bottom: 6px;
`;

export const Value = styled(Text)`
  top: -4px;
  font-family: ${Alegreya.medium};
  font-size: 30px;
  height: 37px;
`;

export const Controls = styled(Row)`
  padding-top: ${size.gap.default}px;
`;

export const ControlIcon = styled(Icon)`
  font-size: 30px;
`;

export const Control = styled(NumericControl)`
  flex: 1;
  justify-content: center;
`;
