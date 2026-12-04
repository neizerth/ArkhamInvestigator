import { View } from "react-native";
import styled from "styled-components/native";
import { assetsSize } from "../../../../../../../config";
import { SidebarIconButton } from "../../SidebarIconButton";
import { ChaosBagButton } from "../button";

export const Container = styled(View)`
  justify-content: flex-end;
  align-items: flex-start;
  min-width: ${assetsSize.main}px;
`;

export const Group = styled(View)`
  gap: 15px;
  align-items: flex-start;
  padding-left: 10px;
`;

export const HistoryGroup = styled(Group)`
  gap: 15px;
  align-items: flex-start;
  padding-left: 10px;
`;

export const Buttons = styled(View)`
  gap: 10px;
  justify-content: flex-end;
`;

export const Button = styled(SidebarIconButton)`
`;

export const ChaosBag = styled(ChaosBagButton)`
  
`;
