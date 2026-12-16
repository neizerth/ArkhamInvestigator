import { BoardDescriptionMenu } from "@modules/board/base/widgets/board-description";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import styled from "styled-components/native";
import { TOP_CONTENT_OFFSET } from "../../../../../../../../config";
import { PortraitDescriptionExpandArea } from "../../PortraitDescriptionExpandArea";
import { PortraitDescriptionTopContent } from "../../top";

export const Container = styled(Animated.View)`
  position: relative;
 
`;

export const Content = styled(View)`
`;

export const ExpandArea = styled(PortraitDescriptionExpandArea)`
	position: absolute;
	top: ${TOP_CONTENT_OFFSET}px;
	bottom: 0;
	left: 0;
	right: 0;
  z-index: 10;
`;

export const TopContent = styled(PortraitDescriptionTopContent)`

`;

export const Menu = styled(BoardDescriptionMenu)`

`;
