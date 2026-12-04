import { Icon as BaseIcon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import styled from "styled-components/native";

export const Container = styled(TouchableOpacity)`
  align-items: center;
  justify-content: center;
  padding: 0px ${({ theme }) => theme.size.gap.default}px;
  min-width: 48px;
  height: 48px;
`;

export const Icon = styled(BaseIcon)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;
