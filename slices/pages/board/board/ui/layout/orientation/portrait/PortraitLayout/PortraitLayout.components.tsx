import { Row } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import {
	AdditionalInfoArea,
	PinnedSkilllChecksMemo as PinnedSkilllChecks,
} from "../../../../shared";
import { Overlay as BaseOverlay } from "../Overlay";
import { PortraitHeader } from "../PortraitHeader";
import * as F from "../footer";
import * as S from "../sidebar";

export const Overlay = styled(BaseOverlay)`
  position: absolute;
  z-index: 2;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
`;

export const Container = styled(View)`
  position: relative;
  padding-top: ${({ theme }) => theme.safeAreaInsets.top + theme.size.gap.small}px;
`;

export const Header = styled(PortraitHeader)`
  position: relative;
`;

export const Main = styled(Row)`
  position: relative;
  padding: 0px ${({ theme }) => theme.size.gap.default}px;
  flex: 1;
`;

export const Area = styled(AdditionalInfoArea)`
  position: relative;
  flex: 1;
`;

export const Footer = styled(F.Footer)`
  position: relative;
`;

export const RightSidebar = styled(S.RightSidebar)`
`;

export const LeftSidebar = styled(S.LeftSidebar)`
`;

export const SkillChecks = styled(PinnedSkilllChecks)`
`;

export const Description = styled(F.PortraitDescription)`
  position: absolute;
  left: 0;
  right: 0;
`;
