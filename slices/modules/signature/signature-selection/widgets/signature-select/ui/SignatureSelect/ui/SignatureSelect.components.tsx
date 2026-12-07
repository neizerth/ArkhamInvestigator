import { View } from "react-native";
import styled, { css } from "styled-components/native";
import { FactionSelect as BaseFactionSelect } from "../../FactionSelect";
import { SignatureSelectFooter } from "../../SignatureSelectFooter";

import { SignatureList } from "@modules/signature/base/entities/ui";
import { SignaturePreviewList } from "@modules/signature/base/features/base/ui";
import { Orientation } from "expo-screen-orientation";
import { getFooterStyle, getListPaddingBottom } from "./SignatureSelect.styles";

export const Container = styled(View)`
  flex: 1;
	${({ theme: { safeAreaInsets, orientation, size } }) => css`
		padding-left: ${orientation.orientation === Orientation.LANDSCAPE_LEFT ? 0 : safeAreaInsets.left}px;
		padding-right: ${safeAreaInsets.right}px;
		flex-direction: ${orientation.landscape ? "row" : "column"};
		gap: ${orientation.landscape ? size.gap.small : 0}px;
	`}
`;

export const Content = styled(View)`
  flex: 1;
`;

export const PreviewList = styled(SignaturePreviewList).attrs(({ theme }) => ({
	contentContainerStyle: {
		paddingBottom: getListPaddingBottom(theme),
	},
}))`
`;

export const List = styled(SignatureList).attrs(({ theme }) => ({
	contentContainerStyle: {
		paddingBottom: getListPaddingBottom(theme),
	},
}))`
`;

export const FactionSelect = styled(BaseFactionSelect)`
	margin: 0px auto 0px auto;
	${({ theme: { orientation } }) =>
		orientation.landscape &&
		css`
		margin: 5px -5px 0px 0px;
		top: -10px;
	`}
`;

export const Footer = styled(SignatureSelectFooter)`
  position: absolute;
  z-index: 1;
  ${({ theme }) => getFooterStyle(theme)}
`;
