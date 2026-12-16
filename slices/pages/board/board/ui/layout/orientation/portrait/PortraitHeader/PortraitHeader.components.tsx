import { BoardSkills } from "@modules/board/base/widgets/board-skills";
import { BoardTitle } from "@modules/board/base/widgets/board-title";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
`;

export const Title = styled(BoardTitle).attrs({
	contentContainerStyle: {
		position: "relative",
		flex: 0,
		zIndex: 1,
	},
})``;

export const Skills = styled(BoardSkills)`
  position: relative;
  z-index: 2;
`;
