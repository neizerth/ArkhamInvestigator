import { View } from "react-native";
import styled from "styled-components/native";
import { color } from "../../../../config";
import { Row } from "../../../grid";
import { Aside, Line } from "./images";

const asideSize = {
	width: 78,
	height: 40,
	ratio: 78 / 40,
};

const lineSize = {
	width: 571,
	height: 5,
	ratio: 571 / 5,
};

const asideWidth = 60;
const asideHeight = asideWidth / asideSize.ratio;

const asideScale = asideSize.width / asideWidth;

const lineScale = asideScale * 0.7;
const lineHeight = lineSize.height * lineScale;
const lineWidth = lineSize.width * lineScale;

export const Container = styled(Row)`
  position: relative;
  justify-content: center;
  align-items: center;
`;

export const Group = styled(View)`
  flex-shrink: 0;
  position: relative;
`;

export const Content = styled(View)`
  display: inline-flex;
`;

const asideOffset = {
	x: -asideWidth * 0.6,
	y: asideHeight * 0.09,
};

export const RuleContainer = styled(View)`
  position: absolute;
  left: -10px;
  right: 0;
  overflow: hidden;
  bottom: ${asideOffset.y}px;
`;

export const Rule = styled(Line).attrs({
	width: lineWidth,
	height: lineHeight,
	fill: color.light10,
})`
  
`;

export const Decoration = styled(Aside).attrs({
	width: asideWidth,
	height: asideHeight,
	fill: color.light10,
})`
  position: absolute;
  bottom: ${asideOffset.y}px;
`;

export const Left = styled(Decoration)`
  left: ${asideOffset.x}px;
`;

export const Right = styled(Decoration)`
  transform: scale(-1, 1);
  right: ${asideOffset.x}px;
`;
