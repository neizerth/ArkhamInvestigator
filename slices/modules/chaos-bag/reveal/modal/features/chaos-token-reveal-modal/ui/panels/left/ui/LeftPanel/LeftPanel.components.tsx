import { Icon, StatIcon } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { RevealMenu } from "../RevealMenu";
import { SkillValuePicker } from "../SkillValuePicker";
import { SkillValueSelect } from "../SkillValueSelect";

export const Container = styled(View)`
`;

export const Placeholder = styled(View)`
`;

export const Content = styled(View)`
  padding: 10px 0;
  flex: 1;
  justify-content: space-between;
  align-items: flex-end;
`;

export const SkillValuePickerContainer = styled(View)`
`;

export const SkillPicker = styled(SkillValuePicker)`
  z-index: 5;
`;

export const SkillTypeIcon = styled(StatIcon)`
  font-size: 35px;
  line-height: 40px;
  color: white;
`;

export const SkillType = styled(View)`
  position: absolute;
  top: ${({ theme }) => (theme.platform.ios ? "-13px" : "-5px")};
  right: -30px;
`;

export const Menu = styled(RevealMenu)`
  position: relative;
  left: -40px;
`;

export const ReferenceIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.gray20};
  font-size: 14px;
`;

export const SetType = styled(SkillValueSelect)`
  position: absolute;
  z-index: 1;
  top: 0px;
  right: -25px;
`;
