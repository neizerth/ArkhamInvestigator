import { GameText } from "@modules/core/theme/shared/ui";
import styled from "styled-components/native";
import { FactionModal } from "../../../base/ui";

export const Container = styled(FactionModal)`
  
`;

export const Text = styled(GameText)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;
