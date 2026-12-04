import { Icon } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Input, Row, Tabs, Text } from "@shared/ui";
import { ContentPage } from "@widgets/content";
import { ActivityIndicator, View } from "react-native";
import styled from "styled-components/native";
import { NewGameClientView } from "../NewGameClientView";
import { NewGameHostView } from "../NewGameHostView";

export const Page = styled(ContentPage)`
  background-color: ${({ theme }) => theme.color.dark30};
`;

export const Hint = styled(Text)`
`;

export const Content = styled(View)`
	gap: ${({ theme }) => theme.size.gap.default}px;
	padding: ${({ theme }) => theme.size.gap.default}px 0;
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
  flex: 1;
`;

export const Player = styled(Row)`
	gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Nickname = styled(View)`
  flex: 1;
	position: relative;
`;

export const NicknameInput = styled(Input).attrs({
	autoCapitalize: "none",
})`
	flex: 1;
`;

export const NetworkInfo = styled(TouchableOpacity)`
	flex-direction: row;
	align-items: center;
`;

export const GenerateIcon = styled(Icon)`
	color: ${({ theme }) => theme.color.light10};
`;

export const GenerateRandomNickname = styled(TouchableOpacity).attrs({
	hitSlop: { top: 10, bottom: 10, left: 10, right: 10 },
	pointerEvents: "box-only",
})`
	background-color: ${({ theme }) => theme.color.dark30};
	border-radius: 0px ${({ theme }) => theme.size.borderRadius.default}px ${({ theme }) => theme.size.borderRadius.default}px 0px;
	border: 1px solid ${({ theme }) => theme.color.dark10};
	border-left-width: 0px;
	padding: 0px ${({ theme }) => theme.size.gap.medium}px;
	position: absolute;
	z-index: 2;
	right: -1px;
	top: 0px;
	bottom: 0px;
	min-width: 44px;
	align-items: center;
	justify-content: center;
`;

export const NetworkIcon = styled(Icon)`
  margin-right: ${({ theme }) => theme.size.gap.default}px;
	color: ${({ theme }) => theme.color.light20};
`;

export const RoleSelect: typeof Tabs = styled(Tabs)`
`;

export const Host = styled(NewGameHostView)`
`;

export const Client = styled(NewGameClientView)`
`;

export const RoleTabs = styled(View)`
`;

export const RoleTabsContent = styled(View)`
  border-left-width: 1px;
	border-right-width: 1px;
	border-bottom-width: 1px;
	border-color: ${({ theme }) => theme.color.dark20};
	border-radius: 0px 0px ${({ theme }) => theme.size.borderRadius.default}px;
`;
