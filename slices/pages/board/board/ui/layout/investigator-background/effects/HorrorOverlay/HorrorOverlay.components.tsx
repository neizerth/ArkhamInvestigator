import { Image, View } from "react-native";
import styled from "styled-components/native";

import { horrorImages } from "@assets/images/game/effects/horror";
export const Container = styled(View)`
  position: relative;
`;

export const HorrorImage = styled(Image).attrs({
	resizeMode: "contain",
})`
  position: absolute;
`;

export const Writing = styled(HorrorImage).attrs({
	source: horrorImages.writing,
	resizeMode: "cover",
})`
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  opacity: 0.3;
`;

export const RR1 = styled(HorrorImage).attrs({
	source: horrorImages.rorschach,
})`
  width: 100%;
  height:100%;
  top: 0;
  left: 0;

  opacity: 0.1;
`;

export const Scratches = styled(HorrorImage).attrs(({ theme }) => ({
	source: horrorImages.scratches,
	resizeMode: "cover",
	tintColor: theme.color.sanity,
}))`
  width: 100%;
  height:100%;
  top: 0;
  left: 0;

  opacity: 0.2;
`;

export const Fog = styled(HorrorImage).attrs(({ theme }) => ({
	source: horrorImages.fog,
	resizeMode: "cover",
	tintColor: theme.color.sanity,
}))`
  width: 100%;
  height:100%;
  top: 0;
  left: 0;

  opacity: 0.9;
`;

export const AreaTop = styled(HorrorImage).attrs({
	source: horrorImages.area,
})`
  left: -5%;
  top: -15%;
  width: 50%;
  height: 50%;
  opacity: 0.6;
`;

export const AreaBottom = styled(HorrorImage).attrs({
	source: horrorImages.area,
})`
  right: -15%;
  bottom: -10%;
  width: 50%;
  height: 50%;
  opacity: 0.6;
`;

export const Eye = styled(HorrorImage).attrs({
	source: horrorImages.eye,
	resizeMode: "cover",
})`
  width: 100%;
  height:100%;
  top: 0;
  left: 0;
  opacity: 0.2;
`;

export const AlmostInsane = styled(HorrorImage).attrs({
	source: horrorImages.almostInsane,
	resizeMode: "cover",
})`
  width: 100%;
  height:100%;
  top: 0;
  left: 0;
  opacity: 0.3;
`;
