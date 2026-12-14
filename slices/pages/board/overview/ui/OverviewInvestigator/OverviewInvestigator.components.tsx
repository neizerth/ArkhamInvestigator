import { Alegreya } from "@assets/fonts";
import {
	ActionsValue,
	CluesValue,
	HealthValue,
	ResourcesValue,
	SanityValue,
} from "@modules/board/base/entities/base/ui/value";
import { ThemeSignaturePreview } from "@modules/core/theme/features/ui";
import { FactionView } from "@modules/faction/entities/ui";
import { SignatureSkillInfo } from "@modules/signature/base/shared/ui";
import { Row, TextView } from "@shared/ui";
import { TouchableOpacity, View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  padding: ${({ theme }) => theme.size.gap.default}px 0;
`;

export const Content = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Image = styled(ThemeSignaturePreview)`
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
`;

export const Primary = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Secondary = styled(Row)`
  flex: 1;
  justify-content: flex-end;
`;

export const Name = styled(TextView)`
  font-size: ${({ theme }) => theme.font.size.default}px;
  font-family: ${Alegreya.bold};
`;

export const Skills = styled(SignatureSkillInfo)`
  
`;

export const Health = styled(HealthValue)`
  
`;

export const Sanity = styled(SanityValue)`
  
`;

export const Clues = styled(CluesValue)`
  
`;

export const Resources = styled(ResourcesValue)`
  
`;

export const Actions = styled(ActionsValue)`
  
`;

export const Stats = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.small}px;
  justify-content: center;
`;

export const FactionPlaceholder = styled(TouchableOpacity)`
  width: 110px;
`;

export const Faction = styled(FactionView).attrs({
	contentContainerStyle: {
		flex: 1,
	},
})`
  font-size: 50px;
`;
