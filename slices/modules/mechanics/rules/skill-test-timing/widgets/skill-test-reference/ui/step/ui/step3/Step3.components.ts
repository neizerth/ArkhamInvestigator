import { Icon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
  z-index: 1;
`;

export const Content = styled(Row)`
  gap: 10px;
  align-items: center;
  justify-content: space-between;
`;

export const History = styled(View)`
  flex: 1;
`;

export const OneMore = styled(TouchableOpacity)`
  width: 48px;
  height: 48px;
  justify-content: center;
  align-items: center;
  border: 1px dashed ${({ theme }) => theme.color.dark10};
  border-radius: 30px;
`;

export const Plus = styled(Icon)`
  color: ${({ theme }) => theme.color.dark10};
`;
