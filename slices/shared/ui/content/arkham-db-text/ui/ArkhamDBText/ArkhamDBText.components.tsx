import { Image as BaseImage } from "expo-image";
import { View } from "react-native";
import styled from "styled-components/native";
import { UnscaledText } from "../../../../behavior";
import { Row } from "../../../../grid";

export const Text = styled(UnscaledText)`
`;

export const Word = styled(Row)`
  flex-wrap: wrap;
`;

export const Token = styled(View)`
  /* flex: 1; */
`;

export const Line = styled(UnscaledText)`
  
`;

export const Break = styled(View)`
  
`;

export const Paragraph = styled(Row)`
  flex-wrap: wrap;
  align-items: flex-end;
`;

export const Image = styled(BaseImage).attrs({
	cachePolicy: "disk",
	contentFit: "contain",
})`
  
`;

export const Container = styled(View)`
  gap: 5px;
`;
