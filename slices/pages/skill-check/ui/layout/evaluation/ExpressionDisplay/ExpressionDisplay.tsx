import {
	type ExpressionDisplayProps as BaseProps,
	SkillCheckExpressionDisplay as Display,
} from "@widgets/game/skill-check";
import { useMemo } from "react";
import { useTheme } from "styled-components/native";
import { getExpressionDisplayStyles } from "./ExpressionDisplay.styles";
import type { ExpressionDisplayType } from "./ExpressionDisplay.types";

export type ExpressionDisplayProps = BaseProps & {
	type?: ExpressionDisplayType;
};

export const ExpressionDisplay = ({
	type = "secondary",
	...props
}: ExpressionDisplayProps) => {
	const theme = useTheme();
	const styleProps = useMemo(
		() => getExpressionDisplayStyles(theme, type),
		[theme, type],
	);
	return <Display {...props} {...styleProps} />;
};
