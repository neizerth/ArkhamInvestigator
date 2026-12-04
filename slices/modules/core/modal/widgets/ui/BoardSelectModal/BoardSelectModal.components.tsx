import { BoardDetailSelect } from "@modules/board/base/features/base/ui";
import { FactionModal } from "@modules/core/modal/shared/base/ui";
import { GameText } from "@modules/core/theme/shared/ui";
import styled from "styled-components/native";

export const Container = styled(FactionModal)`
  
`;

export const Text = styled(GameText)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;

export const Select = styled(BoardDetailSelect)`
  
`;
