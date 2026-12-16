import { selectDescriptionTextSize } from "@modules/board/base/entities/description/lib";
import {
	selectAlwaysShowGameText,
	selectCurrentBoardProp,
	selectShowDescription,
} from "@modules/board/base/shared/lib";
import { selectCurrentFaction } from "@modules/mechanics/board/base/entities/lib";
import {
	CAN_ALWAYS_SHOW_GAME_TEXT,
	IOS_WITH_GESTURE_CONTROL,
} from "@shared/config";
import { useAppSelector, useFadeAnimation } from "@shared/lib";
import { Dimensions, type ViewProps } from "react-native";
import { DESCRIPTION_TEXT_UNIT_SIZE as vw } from "../../config";
import * as C from "./BoardDescription.components";

const screen = Dimensions.get("screen");

export type BoardDescriptionProps = ViewProps;

export const BoardDescription = ({
	children,
	...props
}: BoardDescriptionProps) => {
	const alwaysShowText = useAppSelector(selectAlwaysShowGameText);

	const show = alwaysShowText && CAN_ALWAYS_SHOW_GAME_TEXT;

	const showDescription = useAppSelector(selectShowDescription);
	const textUnit = useAppSelector(
		selectDescriptionTextSize({
			boardId: "current",
			unit: vw,
		}),
	);

	const investigator = useAppSelector(selectCurrentBoardProp("investigator"));
	const faction = useAppSelector(selectCurrentFaction);

	const showText = showDescription || show;

	const descriptionStyle = useFadeAnimation({
		show: showText,
		duration: 300,
	});

	const showFlavor = investigator.flavor && (!show || showDescription);

	const showTraits = !show || showDescription;
	const compactTraits = !show && !showDescription && IOS_WITH_GESTURE_CONTROL;

	return (
		<C.Background {...props} faction={faction} width={screen.width}>
			<C.DescriptionContent>
				<C.TextContent>
					{showTraits && (
						<C.Traits
							unit={vw}
							investigator={investigator}
							compact={compactTraits}
						/>
					)}
					<C.Description style={descriptionStyle}>
						<C.Text investigator={investigator} unit={textUnit} />
						{showFlavor && <C.Flavor unit={vw} investigator={investigator} />}
					</C.Description>
				</C.TextContent>
				{children}
			</C.DescriptionContent>
		</C.Background>
	);
};
