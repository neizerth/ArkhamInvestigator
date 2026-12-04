import { Icon as BaseIcon } from "@modules/core/icon/shared/ui";
import { GameText } from "@modules/core/theme/shared/ui";
import { color, font, size } from "@shared/config";
import { Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Icon = styled(BaseIcon)`
  color: ${color.light10};
`;

export const IconList = styled(View)`
  gap: ${size.gap.default}px;
`;

export const ListItem = styled(View)`
`;

export const IconText = styled(GameText)`
  color: ${color.light10};
  font-size: ${font.size.default}px;
`;

export const ListTitle = styled(Row)`
  align-items: center;
  gap: ${size.gap.small}px
`;
