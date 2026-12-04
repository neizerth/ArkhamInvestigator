import { Copasetic } from "@assets/fonts";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { color } from "@shared/config";
import { UnscaledText } from "@shared/ui";
import styled from "styled-components/native";

export const Container = styled(TouchableOpacity)`

`;

export const Value = styled(UnscaledText)`
  font-family: ${Copasetic.regular};
  font-size: 30px;
  color: ${color.dark10};
  text-align: right;

  letter-spacing: 2px;
`;
