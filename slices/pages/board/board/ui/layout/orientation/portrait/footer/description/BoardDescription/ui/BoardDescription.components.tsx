import {
	InvestigatorFlavor,
	InvestigatorText,
	InvestigatorTraits,
} from "@modules/board/base/entities/typography/ui";
import type { InvestigatorTraitsProps } from "@modules/board/base/entities/typography/ui";
import { FactionDescription } from "@modules/faction/shared/ui";
import { size } from "@shared/config";
import type { FC } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import styled, { css } from "styled-components/native";
import { TOP_CONTENT_OFFSET } from "../../../../../../../../config";
import { BoardDescriptionExpandArea } from "../../BoardDescriptionExpandArea";
import { BoardDescriptionMenu } from "../../BoardDescriptionMenu";
import { BoardDescriptionTopContent } from "../../top";

export const Container = styled(Animated.View)`
  position: relative;
 
`;

export const Background = styled(FactionDescription)`

`;

export const Content = styled(View)`
`;

export const ExpandArea = styled(BoardDescriptionExpandArea)`
	position: absolute;
	top: ${TOP_CONTENT_OFFSET}px;
	bottom: 0;
	left: 0;
	right: 0;
  z-index: 10;
`;

export const TopContent = styled(BoardDescriptionTopContent)`

`;

export const TextContent = styled(View)`
  flex: 1;
`;

export const DescriptionContent = styled(View)`
  flex: 1;
  justify-content: space-between;
`;

export const Description = styled(Animated.View)`
	
`;

export const Menu = styled(BoardDescriptionMenu)`

`;

type TraitsProps = InvestigatorTraitsProps & {
	compact: boolean;
};

export const Traits: FC<TraitsProps> = styled(InvestigatorTraits)`
  ${({ compact }: TraitsProps) =>
		!compact &&
		css`
    margin-top: 5px;
  `}
  margin-bottom: ${size.gap.small}px;
`;

export const Flavor = styled(InvestigatorFlavor).attrs({
	contentContainerStyle: {
		marginTop: 25,
	},
})`
`;

export const Text = styled(InvestigatorText)`
  position: relative;
`;
