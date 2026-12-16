import { BoardSkills } from "@modules/board/base/widgets/board-skills";
import { BoardTitle } from "@modules/board/base/widgets/board-title";
import { View } from "react-native";
import styled from "styled-components/native";
import { landscapeGrid } from "../../../../../config";
import { LandscapeTopBar } from "../LandscapeTopBar";

export const Container = styled(View)`
  position: relative;
`;

export const Main = styled(View)`
  flex: 1;
  flex-direction: row;
`;

export const Left = styled(View)`
  width: ${landscapeGrid.left}px;
`;

export const Center = styled(View)`
  width: ${landscapeGrid.center}px;
`;

export const Right = styled(View)`
  width: ${landscapeGrid.right}px;
`;

export const TopBar = styled(LandscapeTopBar)`
  padding: ${({ theme }) => theme.size.gap.default}px;
`;

export const Title = styled(BoardTitle)`
  left: 0px;
`;

export const Skills = styled(BoardSkills)`
`;
