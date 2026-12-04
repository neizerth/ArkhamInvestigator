import { Icon as BaseIcon } from "@modules/core/icon/shared/ui";
import styled from "styled-components/native";
import { KeyboardButtonContainer } from "../KeyboardButtonContainer";

export const Container = styled(KeyboardButtonContainer)`
`;
export const Icon = styled(BaseIcon)`
  font-size: 25px;
  color: ${({ theme }) => theme.color.light10};
`;
