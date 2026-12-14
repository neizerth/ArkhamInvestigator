import {
	SignatureSkills,
	SignatureTitle,
} from "@modules/signature/base/entities/ui";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  position: relative;
`;

export const Title = styled(SignatureTitle).attrs({
	contentContainerStyle: {
		position: "relative",
		flex: 0,
		zIndex: 1,
	},
})`  
`;

export const Skills = styled(SignatureSkills)`
  position: relative;
  z-index: 2;
`;
