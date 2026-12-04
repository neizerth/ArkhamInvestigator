import { Icon } from "@modules/core/icon/shared/ui";
import { Select as BaseSelect, Row, Text } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { StoreTabs } from "../../../../navigation/store-tabs";

export const Container = styled(View)`
  
`;

export const Tabs = styled(StoreTabs)`
  
`;

export const Select: typeof BaseSelect = styled(BaseSelect)`
  background-color: ${({ theme }) => theme.color.dark30};
  border: 1px solid ${({ theme }) => theme.color.dark20};
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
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
  
`;

export const ItemIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.light10};
  text-align: center;
  width: 24px;
`;
