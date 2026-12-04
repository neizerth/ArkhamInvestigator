import { Icon as BaseIcon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import styled from "styled-components/native";

export const Container = styled(TouchableOpacity)`
  width: 50px;
  aspect-ratio: 1;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.color.light10};
  justify-content: center;
  align-items: center;
`;

export const Icon = styled(BaseIcon)`
  font-size: 20px;
  color: ${({ theme }) => theme.color.dark10};
`;
