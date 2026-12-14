import { defaultSkillImage, skillsImages } from "@assets/images/game/skills";
import { selectArtworksEnabled } from "@modules/core/theme/shared/lib";
import { getFactionImage } from "@modules/faction/shared/lib";
import { useAppSelector } from "@shared/lib";
import type { InvestigatorSkillType, PropsWithFaction } from "@shared/model";
import type React from "react";
import { useCallback } from "react";
import type { ViewProps } from "react-native";
import * as C from "./SignatureSkills.components";
import { getSkillsStyle } from "./SignatureSkills.styles";

const { round: rnd } = Math;

export type SignatureSkillsProps = ViewProps &
	SignatureBaseSkillsProps & {
		width: number;
		height: number;
	};

export type RenderSignatureSkillItem = {
	type: InvestigatorSkillType;
	width: number;
	height: number;
};

export type SignatureBaseSkillsProps = PropsWithFaction & {
	parallel: boolean;
	renderSkill: (item: RenderSignatureSkillItem) => React.ReactElement;
};

export const SignatureSkills = ({
	width,
	height,
	parallel,
	faction,
	renderSkill: renderSkillProp,
	...props
}: SignatureSkillsProps) => {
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
