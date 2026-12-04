import { Icon as BaseIcon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import styled from "styled-components/native";

export const Container = styled(TouchableOpacity)`
  padding: ${({ theme }) => theme.size.gap.small}px;
  transform: translateY(2px);
`;

const fontSize = 22;

export const Icon = styled(BaseIcon)`
  font-size: ${fontSize}px;
  line-height: ${fontSize}px;
`;
