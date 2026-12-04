import { GameText } from "@modules/core/theme/shared/ui";
import type { ComponentStyleMap } from "@shared/ui";
import { mergeDeepRight } from "ramda";
import { useTheme } from "styled-components/native";
import { getInvestigatorTextStyle } from "./InvestigatorText.styles";
import type { InvestigatorTextProps } from "./InvestigatorText.types";

export const InvestigatorText = (props: InvestigatorTextProps) => {
	const { text, locale } = props.investigator;
	const theme = useTheme();

	const { unit = 0 } = props;

	const styleSheet = getInvestigatorTextStyle({
		language: locale,
		unit,
		ios: theme.platform.ios,
		theme,
	});

	const componentStyles = mergeDeepRight(
		props.componentStyles || {},
		styleSheet.componentStyles,
	) as ComponentStyleMap;

	return (
		<GameText
			{...props}
			value={text}
			componentStyles={componentStyles}
			style={[styleSheet.style, props.style]}
		/>
	);
};
