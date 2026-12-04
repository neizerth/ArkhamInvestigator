import { Pressable } from "@modules/core/touch/shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { TOP_CONTENT_OFFSET } from "../../../../../../../../config";
import { BoardDescriptionSecondaryControls } from "../BoardDescriptionSecondaryControls";
import { BoardDescriptionTopMenu } from "../BoardDescriptionTopMenu";

export const Container = styled(View)`
  min-height: ${TOP_CONTENT_OFFSET}px;
  justify-content: flex-end;
`;

export const TopMenu = styled(BoardDescriptionTopMenu)`
  
`;

export const ExpandArea = styled(Pressable)`
  flex: 1;
`;

export const Secondary = styled(BoardDescriptionSecondaryControls)`
  margin-bottom: 40px;
`;
