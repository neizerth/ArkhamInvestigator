import { Icon } from "@modules/core/icon/shared/ui";
import { Select as BaseSelect, Row, Text } from "@shared/ui";
import styled from "styled-components/native";

export const Select: typeof BaseSelect = styled(BaseSelect)`
  background-color: ${({ theme }) => theme.color.dark30};
  border: 1px solid ${({ theme }) => theme.color.dark20};
`;

export const FFG = styled(Icon)`
  color: ${({ theme }) => theme.color.ffg.light};
`;

export const EnIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.gray20};
  text-align: center;
`;

export const Item = styled(Row)`
  padding: ${({ theme }) => theme.size.gap.small}px ${({ theme }) => theme.size.gap.default}px;
  gap: ${({ theme }) => theme.size.gap.small}px;
  align-items: center;
  min-height: 48px;
`;

export const ItemText = styled(Text)`
  flex: 1;
  flex-wrap: wrap;
`;

export const ItemIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.light10};
  text-align: center;
  width: 24px;
`;
