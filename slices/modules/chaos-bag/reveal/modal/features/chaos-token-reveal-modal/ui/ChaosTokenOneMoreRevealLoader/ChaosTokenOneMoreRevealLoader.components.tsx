import { ChaosTokenRevealLoader } from "@modules/chaos-bag/reveal/base/entities/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import styled from "styled-components/native";

export const Loader = styled(ChaosTokenRevealLoader).attrs({
	size: 150,
})`
  flex: 1;
`;

export const Container = styled(TouchableOpacity)`

`;
