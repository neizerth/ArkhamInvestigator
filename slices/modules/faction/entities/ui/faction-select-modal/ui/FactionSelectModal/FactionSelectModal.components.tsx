import { CustomModal } from "@modules/core/modal/shared/base/ui";
import { Row } from "@shared/ui";
import styled from "styled-components/native";
import { FactionSelectButton } from "../FactionSelectButton";

export const Content = styled(Row)`
  flex: 1;
  justify-content: center;
  padding: 0px ${({ theme }) => theme.size.gap.medium}px;
  background-color: ${({ theme }) => theme.color.modal.background.light};
  border-radius: ${({ theme }) => theme.size.borderRadius.large}px;
  align-items: center;
  gap: ${({ theme }) => theme.size.gap.medium}px;
  max-height: 85px;
`;

export const Modal = styled(CustomModal)`
  padding: ${({ theme }) => theme.size.gap.large}px;
`;

export const Button = styled(FactionSelectButton)`
  flex: 1;
`;
