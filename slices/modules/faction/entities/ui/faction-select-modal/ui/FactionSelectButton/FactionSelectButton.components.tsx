import { Icon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { FactionIconImage } from "@modules/faction/shared/ui";
import { color } from "@shared/config";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(TouchableOpacity)`
  position: relative;
  align-items: center;
`;

export const Faction = styled(FactionIconImage)`
  width: 50px;
  flex: 1;
`;

export const Neutral = styled(View)`
  justify-content: center;
  align-items: center;
  width: 50px;
`;
export const NeutralIcon = styled(Icon)`
  color: ${color.light10};
  padding-bottom: 5px;
  font-size: 40px;
  line-height: 40px;
  text-align: center;
`;
