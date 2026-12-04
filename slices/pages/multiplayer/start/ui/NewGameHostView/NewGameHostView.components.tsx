import { CrimsonPro } from "@assets/fonts";
import { Icon, type IconProps } from "@modules/core/icon/shared/ui";
import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Button, Row, Text } from "@shared/ui";
import type { FC } from "react";
import { ActivityIndicator, View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import styled, { css } from "styled-components/native";

export const Container = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px;
  padding: 0 ${({ theme }) => theme.size.gap.default}px;
`;

export const Invite = styled(View)`
  justify-content: center;
  align-items: center;
`;

export const Info = styled(View)`
  padding: 37px 0px ${({ theme }) => theme.size.gap.default}px 0;
  gap: ${({ theme }) => theme.size.gap.default}px;
  flex: 1;
`;

export const Clients = styled(View)`
  min-height: 80px;
  padding-right: ${({ theme }) => theme.size.gap.default}px;
`;

export const ClientsInfo = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const ClientsCountText = styled(Text)`
  font-size: ${({ theme }) => theme.font.size.medium}px;
  text-align: center;
`;

export const ClientsCountValue = styled(Text)`
  font-size: ${({ theme }) => theme.font.size.default}px;
`;

export const QRButton = styled(TouchableOpacity)`
  background-color: ${({ theme }) => theme.color.white};
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.size.gap.small}px;
  border-radius: ${({ theme }) => theme.size.borderRadius.default}px;
`;

export const QR = styled(QRCode)`

`;

export const Share = styled(TouchableOpacity)`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.size.gap.default}px;
  padding: ${({ theme }) => theme.size.gap.medium}px 0;
`;

export const ShareIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.light10};
`;

export const ShareText = styled(Text)`
  font-size: ${({ theme }) => theme.font.size.default}px;
`;

export const Code = styled(TouchableOpacity)`
  padding: ${({ theme }) => theme.size.gap.default}px 0;
`;

export const CodeHeader = styled(Row)`
  justify-content: center;
  align-items: center;
  gap: ${({ theme }) => theme.size.gap.small}px;
  padding-bottom: ${({ theme }) => theme.size.gap.small}px;

  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.color.dark10};
`;

export const CodeLabel = styled(Text)`
  font-size: ${({ theme }) => theme.font.size.small}px;
  text-align: center;
`;

export const CodeIcon = styled(Icon)`
  color: ${({ theme }) => theme.color.light10};
  font-size: ${({ theme }) => theme.font.size.small}px;
`;

export const CodeValue = styled(Text)`
  font-size: 26px;
  line-height: 30px;
  color: ${({ theme }) => theme.color.light10};
  font-family: ${CrimsonPro.regular};
  text-align: center;
`;

export const Client = styled(Text)`
  padding-right: ${({ theme }) => theme.size.gap.default}px;
`;

export const HostClient = styled(Row)`
  position: relative;
  gap: 3px;
  align-items: center;
`;

type SelfIconProps = IconProps & {
	isHostRunning?: boolean;
};

export const SelfIcon: FC<SelfIconProps> = styled(Icon)`
  color: ${({ theme }) => theme.color.white};
  ${({ isHostRunning }: SelfIconProps) =>
		isHostRunning &&
		css`
    color:rgb(96, 205, 103);
  `}
  font-size: 14px;
  line-height: 14px;
  top: 1px;
`;

export const Next = styled(Button)`
background-color: ${({ theme }) => theme.color.dark20};

`;

export const NoHostIP = styled(Text)`
	padding: ${({ theme }) => theme.size.gap.default}px 0px;
	flex-shrink: 1;
	min-width: 0;
`;

export const Loader = styled(ActivityIndicator).attrs(({ theme }) => ({
	color: theme.color.dark10,
}))`
`;

export const NoIP = styled(Row)`
	padding: ${({ theme }) => theme.size.gap.default}px;
  gap: ${({ theme }) => theme.size.gap.default}px;
`;
