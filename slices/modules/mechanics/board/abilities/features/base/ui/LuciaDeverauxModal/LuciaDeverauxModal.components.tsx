import { CustomModal, FactionModal } from "@modules/core/modal/shared/base/ui";
import { SignatureDetailSelect } from "@modules/signature/base/features/base/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Modal = styled(CustomModal)`
`;

export const Confirm = styled(FactionModal)`
  
`;

export const Select = styled(SignatureDetailSelect)`
  
`;

export const Content = styled(View)`
  height: 90px;
  padding-top: ${({ theme }) => theme.size.gap.large}px;
  gap: ${({ theme }) => theme.size.gap.medium}px;
`;
