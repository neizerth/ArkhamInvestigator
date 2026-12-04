import { Icon } from "@modules/core/icon/shared/ui";
import { color, size } from "@shared/config";
import { Select as BaseSelect, Row, Text } from "@shared/ui";
import styled from "styled-components/native";

export const Select: typeof BaseSelect = styled(BaseSelect)`
  background-color: ${color.dark30};
  border: 1px solid ${color.dark20};
`;

export const FFG = styled(Icon)`
  color: ${color.ffg.light};
`;

export const EnIcon = styled(Icon)`
  color: ${color.gray20};
  text-align: center;
`;

export const Item = styled(Row)`
  padding: ${size.gap.small}px ${size.gap.default}px;
  gap: ${size.gap.small}px;
  align-items: center;
  min-height: 48px;
`;

export const ItemText = styled(Text)`
  flex: 1;
  flex-wrap: wrap;
`;

export const ItemIcon = styled(Icon)`
  color: ${color.light10};
  text-align: center;
  width: 24px;
`;
