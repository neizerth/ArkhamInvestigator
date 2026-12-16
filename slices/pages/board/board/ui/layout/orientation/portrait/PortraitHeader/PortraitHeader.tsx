import { useContext } from "react";
import type { ViewProps } from "react-native";
import { LayoutContext } from "../../../../../config";
import { getSkillsSize, getTitleSize } from "../../../../../lib";
import * as C from "./PortraitHeader.components";
import { getHeaderStyle, getSkillsStyle } from "./PortraitHeader.styles";

export type PortraitHeaderProps = ViewProps;

export const PortraitHeader = ({
	onLayout,
	style,
	...props
}: PortraitHeaderProps) => {
	const { layout } = useContext(LayoutContext);

	const titleSize = getTitleSize(layout);
	const skillsSize = getSkillsSize(layout);

	const headerStyle = getHeaderStyle({
		direction: layout.type,
		gap: layout.gap,
	});
	const skillsStyle = getSkillsStyle({
		direction: layout.type,
		gap: layout.gap,
	});

	return (
		<C.Container {...props} onLayout={onLayout} style={[style, headerStyle]}>
			<C.Title width={titleSize.width} height={titleSize.height} />
			<C.Skills
				width={skillsSize.width}
				height={skillsSize.height}
				style={skillsStyle}
			/>
		</C.Container>
	);
};
