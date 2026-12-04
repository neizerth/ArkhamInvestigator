import { Icon } from "@modules/core/icon/shared/ui";
import { Dot } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  width: 25px;
  height: 25px;
  justify-content: center;
  align-items: center;
`;

export const NoType = styled(Dot)`
  background-color: ${({ theme }) => theme.color.white};
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
`;

export const SkillType = styled(Icon)`
  font-size: 15px;
  color: ${({ theme }) => theme.color.white};
  text-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
`;
