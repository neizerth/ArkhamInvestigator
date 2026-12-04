import styled from "styled-components/native";
import { ChaosTokenOneMoreRevealLoader } from "../ChaosTokenOneMoreRevealLoader";
import { ChaosTokenRevealModalClose } from "../ChaosTokenRevealModalClose";
import { ChaosTokenRevealModalContainer } from "../ChaosTokenRevealModalContainer";
import { ChaosTokenRevealModalContent } from "../ChaosTokenRevealModalContent";
import {
	BottomPanel,
	CenterPanel,
	LeftPanel,
	RightPanel,
	TopPanel,
} from "../panels";

export const Container = styled(ChaosTokenRevealModalContainer)`

`;

export const OneMoreLoader = styled(ChaosTokenOneMoreRevealLoader)`
  position: absolute;
  z-index: 5;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
`;

export const Content = styled(ChaosTokenRevealModalContent)`
`;

export const TopView = styled(TopPanel)`
  position: absolute;
  bottom: 165px; 
  left: -90px;
  right: -90px;
`;

export const BottomView = styled(BottomPanel)`
  top: 170px; 
  position: absolute;
  left: -20px;
  right: -20px;
`;

export const LeftView = styled(LeftPanel)`
  right: 160px;
  position: absolute;
  top: 0;
  bottom: 0;
`;

export const RightView = styled(RightPanel)`
  left: 160px;
  position: absolute;
  top: 0;
  bottom: 0;
`;

export const CenterView = styled(CenterPanel)`

`;

export const Close = styled(ChaosTokenRevealModalClose)`
  position: absolute;
  top: ${({ theme }) => theme.statusBarHeight}px;
  right: 0;
`;
