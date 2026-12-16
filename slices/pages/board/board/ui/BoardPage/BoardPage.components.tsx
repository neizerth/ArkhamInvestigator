import { withOrientation } from "@modules/core/device/entities/base/lib";
import { View } from "react-native";
import styled from "styled-components/native";
import {
	LandscapeLayout as BaseLandscapeLayout,
	PortraitLayout as BasePortraitLayout,
} from "../layout";
import { InvestigatorBackground } from "../layout/investigator-background/InvestigatorBackground";

export const Container = styled(View)`
  flex: 1;
  position: relative;
  background-color: ${({ theme }) => theme.color.dark30};
`;

export const Background = styled(InvestigatorBackground)`
  position: absolute;
  flex: 1;
  z-index: 1;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
`;

const PortraitLayout = styled(BasePortraitLayout)`
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
`;

const LandscapeLayout = styled(BaseLandscapeLayout)`
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
`;

export const Layout = withOrientation({
	Portrait: PortraitLayout,
	Landscape: LandscapeLayout,
	defaultOrientation: "portrait",
});
