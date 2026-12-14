import { Alegreya } from "@assets/fonts";
import { GameText } from "@modules/core/theme/shared/ui";
import { SignatureSkillInfo } from "@modules/signature/base/shared/ui";
import { Column, Row, UnscaledText } from "@shared/ui";
import { Image as BaseImage } from "expo-image";
import { View } from "react-native";
import styled from "styled-components/native";
import { css } from "styled-components/native";
import { InvestigatorCounters } from "../InvestigatorCounters";
import { InvestigatorStats } from "../InvestigatorStats";
import { InvestigatorTrauma } from "../InvestigatorTrauma";
import { InvestigatorXP } from "../InvestigatorXP";

export const Container = styled(View)`
  flex-grow: 1;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Details = styled(Column)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Traits = styled(UnscaledText)`
  font-size: ${({ theme }) => theme.font.size.default}px;
  font-family: ${Alegreya.bold};
  color: ${({ theme }) => theme.color.light10};

  max-width: 220px;
`;

export const Skills = styled(SignatureSkillInfo)`
`;

export { View as Section };

const imageStyle = css`
  max-width: 110px;
  height: 110px;
  flex: 1;
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
`;

export const Image = styled(BaseImage)`
  ${imageStyle}
`;

export const ImageContainer = styled(Row)`
  justify-content: flex-end;
  flex: 1;
`;

export const InvestigatorText = styled(GameText)`
  font-size: ${({ theme }) => theme.font.size.default}px;
  font-family: ${Alegreya.medium};
  color: ${({ theme }) => theme.color.light10};
`;

export const InvestigatorTextContainer = styled(View)`
  padding: 2px 0px 2px 6px;
  border-left-width: 2px;
  border-left-color: ${({ theme }) => theme.color.dark10};
`;

export const MainInfo = styled(Row)`
  justify-content: space-between;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Stats = styled(InvestigatorStats)`
  
`;

export const Trauma = styled(InvestigatorTrauma)`
  flex: 2;
`;

export const Settings = styled(View)`
  justify-content: space-between;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const StatSettings = styled(Row)`
  justify-content: space-between;
`;

export { Row };

export const XP = styled(InvestigatorXP)`
  flex: 1;
`;

export const Counters = styled(InvestigatorCounters)`
  flex: 1;
`;
