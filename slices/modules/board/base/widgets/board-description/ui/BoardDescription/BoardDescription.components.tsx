import {
	InvestigatorFlavor,
	InvestigatorText,
	InvestigatorTraits,
} from "@modules/board/base/entities/typography/ui";
import type { InvestigatorTraitsProps } from "@modules/board/base/entities/typography/ui";
import { FactionDescription } from "@modules/faction/shared/ui";
import type { FC } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import styled, { css } from "styled-components/native";

export const Background = styled(FactionDescription)`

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

type TraitsProps = InvestigatorTraitsProps & {
	compact: boolean;
};

export const Traits: FC<TraitsProps> = styled(InvestigatorTraits)`
  ${({ compact }: TraitsProps) =>
		!compact &&
		css`
    margin-top: 5px;
  `}
  margin-bottom: ${({ theme }) => theme.size.gap.small}px;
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
