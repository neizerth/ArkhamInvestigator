import { defaultSkillImage, skillsImages } from "@assets/images/game/skills";
import { selectArtworksEnabled } from "@modules/core/theme/shared/lib";
import { getFactionImage } from "@modules/faction/shared/lib";
import { type WithSizeOptions, useAppSelector, withRatio } from "@shared/lib";
import type { InvestigatorSkillType, PropsWithFaction } from "@shared/model";
import type React from "react";
import { useCallback } from "react";
import type { ViewProps } from "react-native";
import * as C from "./SignatureSkillView.components";
import {
	getSkillsStyle,
	signatureSkillViewStyle,
} from "./SignatureSkillView.styles";

const { round: rnd } = Math;

export type SignatureSkillViewProps = ViewProps &
	WithSizeOptions &
	SignatureSkillViewBaseProps;

export type RenderSignatureSkillItem = {
	type: InvestigatorSkillType;
	width: number;
	height: number;
};

export type SignatureSkillViewBaseProps = PropsWithFaction & {
	parallel: boolean;
	renderSkill: (item: RenderSignatureSkillItem) => React.ReactElement;
};

export const SignatureSkillView = ({
	parallel,
	faction,
	renderSkill: renderSkillProp,
	...props
}: SignatureSkillViewProps) => {
	const { width, height } = withRatio(signatureSkillViewStyle.ratio, props);
	const artworksEnabled = useAppSelector(selectArtworksEnabled);
	const factionImage = getFactionImage({
		images: skillsImages,
		parallel,
		faction,
	});

	const source = artworksEnabled ? factionImage : defaultSkillImage;

	const skillsStyle = getSkillsStyle(width);

	const renderSkill = useCallback(
		(type: InvestigatorSkillType) => {
			return renderSkillProp({
				type,
				width: rnd(width / 10),
				height: rnd(height * 0.85),
			});
		},
		[width, renderSkillProp, height],
	);

	return (
		<C.Container {...props}>
			<C.Background width={width} height={height} source={source}>
				<C.Content style={skillsStyle}>
					{renderSkill("willpower")}
					{renderSkill("intellect")}
					{renderSkill("combat")}
					{renderSkill("agility")}
				</C.Content>
			</C.Background>
		</C.Container>
	);
};
