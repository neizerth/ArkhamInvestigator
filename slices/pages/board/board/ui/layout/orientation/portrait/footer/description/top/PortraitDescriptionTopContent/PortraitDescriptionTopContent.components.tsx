import { Pressable } from "@modules/core/touch/shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { TOP_CONTENT_OFFSET } from "../../../../../../../../config";
import { PortraitDescriptionSecondaryControls } from "../PortraitDescriptionSecondaryControls";
import { PortraitDescriptionTopMenu } from "../PortraitDescriptionTopMenu";

export const Container = styled(View)`
  min-height: ${TOP_CONTENT_OFFSET}px;
  justify-content: flex-end;
`;

export const TopMenu = styled(PortraitDescriptionTopMenu)`
  
`;

export const ExpandArea = styled(Pressable)`
  flex: 1;
`;

export const Secondary = styled(PortraitDescriptionSecondaryControls)`
  margin-bottom: 40px;
`;
