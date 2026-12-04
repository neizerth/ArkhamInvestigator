import {
	ReferenceBackground,
	ReferenceSectionHeader,
	ReferenceTitle,
} from "@modules/mechanics/rules/base/shared/ui";
import { View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import styled from "styled-components/native";
import { RoundReferencePhase } from "../phase";

export const Container = styled(ReferenceBackground)`
`;

export const Content = styled(View)`
  flex: 1;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Title = styled(View)`
  align-items: center;
`;

export const Body = styled(View)`
  position: relative;
  flex: 1;
`;

export const ActivePhase = styled(ReferenceSectionHeader).attrs({
	style: {
		position: "absolute",
		zIndex: 1,
		left: 0,
		right: 0,
		top: -7,
	},
})`
`;

export const TitleContent = styled(ReferenceTitle)`
	font-size: ${({ theme }) => theme.font.size.large}px;
  color: ${({ theme }) => theme.color.title};
`;

export const Phases: typeof FlatList = styled(FlatList)`
  flex: 1;
`;

export const Phase = styled(RoundReferencePhase)`

`;
