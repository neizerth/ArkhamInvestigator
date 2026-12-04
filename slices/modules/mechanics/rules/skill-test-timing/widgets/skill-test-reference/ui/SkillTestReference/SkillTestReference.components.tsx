import {
	ReferenceBackground,
	ReferenceTitle,
} from "@modules/mechanics/rules/base/shared/ui";
import { View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import styled from "styled-components/native";
import { SkillTestReferenceStep } from "../step";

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

export const TitleContent = styled(ReferenceTitle)`
	font-size: ${({ theme }) => theme.font.size.large}px;
  color: ${({ theme }) => theme.color.title};
`;

export const Step = styled(SkillTestReferenceStep)`
`;

export const Steps: typeof FlatList = styled(FlatList).attrs(({ theme }) => ({
	contentContainerStyle: {
		gap: theme.size.gap.default,
	},
}))`
  flex: 1;
`;
