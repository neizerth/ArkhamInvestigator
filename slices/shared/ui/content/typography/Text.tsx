import { Alegreya } from "@assets/fonts";
import styled from "styled-components/native";
import { color, font } from "../../../config";
import { UnscaledText } from "../../behavior/UnscaledText";

export const Text = styled(UnscaledText)`
  color: ${color.light10};
  font-family: ${Alegreya.regular};
  font-size: ${font.size.default}px;
`;

export const Bold = styled(Text)`
  font-family: ${Alegreya.bold};
`;

export const Italic = styled(Text)`
  font-family: ${Alegreya.italic};
`;
