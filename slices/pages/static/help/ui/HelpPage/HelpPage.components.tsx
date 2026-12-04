import { Icon as BaseIcon } from "@modules/core/icon/shared/ui";
import { GameText } from "@modules/core/theme/shared/ui";
import { Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Icon = styled(BaseIcon)`
  color: ${({ theme }) => theme.color.light10};
`;

export const IconList = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const ListItem = styled(View)`
`;

export const IconText = styled(GameText)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.default}px;
`;

export const ListTitle = styled(Row)`
  align-items: center;
  gap: ${({ theme }) => theme.size.gap.small}px
`;
