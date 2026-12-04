import { CrimsonPro, EBGaramond, FangSong, Yoon } from "@assets/fonts";
import { IconButton } from "@shared/ui";

import { withLocale } from "@modules/core/i18n/shared/lib";
import type { FC } from "react";
import { Platform, View, type ViewProps } from "react-native";
import styled, { css } from "styled-components/native";
import { phaseContentFontSize } from "../../../config";

import {
	ReferenceSectionBackground,
	type ReferenceSectionBackgroundProps,
	ReferenceSectionHeader,
	ReferenceSectionStep,
} from "@modules/mechanics/rules/base/shared/ui";
import { RoundReferenceStepContent } from "../../step";
import { RoundPhaseActions } from "../RoundPhaseActions";

const ios = Platform.OS === "ios";

type ContainerProps = ViewProps & {
	open?: boolean;
};

export const Container: FC<ContainerProps> = styled(View)`
	padding-bottom: 10px;
	${({ open }: ContentProps) =>
		open &&
		css`
		margin-bottom: -10px;
	`}
`;

export const Wrapper = styled(View)`
	position: relative;
`;

type PropsWithOpen = {
	open?: boolean;
};

type ContentProps = ViewProps & PropsWithOpen;

export const Content: FC<ContentProps> = styled(View)`
	position: relative;
	padding: 0 10px 0px;
	gap: 10px;
	z-index: 1;
	${({ open }: ContentProps) =>
		open &&
		css`
		padding-bottom: 40px;
	`}
`;

export const Header = styled(ReferenceSectionHeader)`
`;

export const PlayIcon = styled(IconButton).attrs(({ theme }) => ({
	iconStyle: {
		fontSize: 14,
		lineHeight: 14,
		color: theme.color.title,
	},
}))`
	padding: 5px;
`;

export const NoPlay = styled(View)`
	width: 24px;
`;

type BackgroundProps = ReferenceSectionBackgroundProps & PropsWithOpen;

export const Background: FC<BackgroundProps> = styled(
	ReferenceSectionBackground,
)`
	top: 0px;
	bottom: 0px;
	left: 0px;
	right: 0px;
	opacity: 0.6;
	position: absolute;
`;

export const PhaseBackground = styled(Background).attrs({
	height: 52,
})`
	top: 0px;
	bottom: 0px;
	left: 0px;
	right: 0px;
	opacity: 0.6;
	position: absolute;
`;

export const Hint = withLocale({
	style: (theme) => ({
		default: {
			fontFamily: CrimsonPro.italic,
			fontSize: phaseContentFontSize,
			color: theme.color.rulesText,
			paddingHorizontal: 13,
			paddingBottom: 2,
		},
		ru: {
			fontFamily: EBGaramond.italic,
		},
		ko: {
			fontFamily: Yoon.D330.italic,
		},
		zh: {
			fontFamily: FangSong.italic,
		},
		"zh-cn": {
			fontFamily: FangSong.italic,
		},
	}),
});

export const Details = styled(View)`
	gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const Steps = styled(View)`
	gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Step = styled(ReferenceSectionStep)`
`;

export const StepContent = styled(RoundReferenceStepContent)`
`;

export const Actions = styled(RoundPhaseActions)`
	z-index: 2;
	position: absolute;
	top: 0;
	bottom: 0;
	right: 35px;
`;
