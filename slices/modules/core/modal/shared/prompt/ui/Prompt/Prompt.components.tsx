import { Alegreya } from "@assets/fonts";
import { GameText } from "@modules/core/theme/shared/ui";
import { color, font, size } from "@shared/config";
import { Input as TextInput } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { FactionModal } from "../../../base/ui";

export const Container = styled(FactionModal)`
`;

export const Content = styled(View)`
  gap: ${size.gap.default}px;
`;

export const Input = styled(TextInput)`

`;

export const Text = styled(GameText)`
  color: ${color.light10};
  font-size: ${font.size.default}px;
`;

export const ErrorMessage = styled(GameText)`
  color: ${color.status.error.light20};
  font-family: ${Alegreya.bold};
  font-size: ${font.size.default}px;
`;
