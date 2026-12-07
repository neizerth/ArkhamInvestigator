import { FactionCardMemo as FactionCard } from "@modules/faction/shared/ui";
import type { AppTheme } from "@shared/model";
import { Outside as BaseOutside } from "@shared/ui";
import { ActivityIndicator, View } from "react-native";
import styled from "styled-components/native";

export const Outside = styled(BaseOutside)`
  z-index: 1;
`;

export const Container = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
`;

export const getContentPadding = ({ theme }: { theme: AppTheme }) => {
	const { size, statusBarHeight, orientation, safeAreaInsets } = theme;
	if (orientation.landscape) {
		return `0px ${safeAreaInsets.right}px 0px ${safeAreaInsets.left}px`;
	}
	return `${statusBarHeight + size.gap.default}px ${size.gap.default}px 50px`;
};

export const Content = styled(View)`
  flex: 1;
  position: relative;
  z-index: 2;
  justify-content: center;
  width: 100%;
  max-width: 500px;
  padding: ${getContentPadding};
`;

export const Sections = styled(View)`
    gap: ${({ theme }) => theme.size.gap.default}px;
  `;

export const Card = styled(FactionCard)`
  flex: 1;
  position: relative;
  min-height: 300px;
  z-index: 2;
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
	padding: ${({ theme }) => theme.size.gap.default}px 0;
  flex: 1;
  min-height: 300px;
  align-items: center;
  justify-content: center;
`;
