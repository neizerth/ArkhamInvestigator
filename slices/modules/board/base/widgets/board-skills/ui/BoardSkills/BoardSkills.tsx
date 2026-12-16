import type { ViewProps } from "react-native";

import { selectBoardIsParallel } from "@modules/board/base/entities/base/lib";
import { useBoardId } from "@modules/board/base/shared/lib";
import { selectBoardFaction } from "@modules/mechanics/board/base/entities/lib";
import type { RenderSignatureSkillItem } from "@modules/signature/base/entities/ui";
import { SignatureSkillView } from "@modules/signature/base/entities/ui";
import { type WithSizeOptions, useAppSelector } from "@shared/lib";
import { useCallback } from "react";
import * as C from "./BoardSkills.components";

export type BoardSkillsProps = ViewProps & WithSizeOptions;

export const BoardSkills = (props: BoardSkillsProps) => {
	const boardId = useBoardId();
	const faction = useAppSelector(selectBoardFaction(boardId));
	const isParallel = useAppSelector(selectBoardIsParallel(boardId));

	const renderSkill = useCallback((props: RenderSignatureSkillItem) => {
		return <C.Skill {...props} />;
	}, []);

	return (
		<SignatureSkillView
			{...props}
			renderSkill={renderSkill}
			faction={faction}
			parallel={isParallel}
		/>
	);
};
