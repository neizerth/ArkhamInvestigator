import {
	InvestigatorSkills,
	InvestigatorTitle,
} from "@modules/signature/base/entities/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
`;

export const Title = styled(InvestigatorTitle).attrs({
	contentContainerStyle: {
		position: "relative",
		flex: 0,
		zIndex: 1,
	},
})`  
`;

export const Skills = styled(InvestigatorSkills)`
  position: relative;
  z-index: 2;
`;
