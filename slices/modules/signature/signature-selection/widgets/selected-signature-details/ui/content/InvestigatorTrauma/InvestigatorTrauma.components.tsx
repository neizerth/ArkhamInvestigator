import { Alegreya } from "@assets/fonts";
import { HealthValue, SanityValue } from "@modules/board/base/entities/base/ui";
import { size } from "@shared/config";
import { NumericControl, Row, Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  /* padding: ; */
`;

export const Title = styled(Text)`
  font-family: ${Alegreya.medium};
`;

export const Controls = styled(Row)`
  padding-top: ${size.gap.default}px;
`;

export const Control = styled(NumericControl)`
  flex: 1;
  justify-content: center;
`;

export const Health = styled(HealthValue)`
`;

export const Sanity = styled(SanityValue)`
  
`;
