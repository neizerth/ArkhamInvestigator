import { Alegreya } from "@assets/fonts";
import { GameText } from "@modules/core/theme/shared/ui";
import { Input as TextInput } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { FactionModal } from "../../../base/ui";

export const Container = styled(FactionModal)`
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Input = styled(TextInput)`

`;

export const Text = styled(GameText)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;

export const ErrorMessage = styled(GameText)`
  color: ${({ theme }) => theme.color.status.error.light20};
  font-family: ${Alegreya.bold};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;
