import { selectShowDescription } from "@modules/board/base/shared/lib";
import { BoardDescription } from "@modules/board/base/widgets/board-description";
import { useAppSelector } from "@shared/lib";
import { View, type ViewProps } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import { TOP_CONTENT_OFFSET } from "../../../../../../../../config";
import {
	useContainerAnimation,
	useDescriptionBackButton,
	useDescriptionGestures,
} from "../lib";
import * as C from "./PortraitDescription.components";

export type PortraitDescriptionProps = ViewProps;

export const PortraitDescription = ({ ...props }: PortraitDescriptionProps) => {
	const showDescription = useAppSelector(selectShowDescription);

	useDescriptionBackButton();

	const containerStyle = useContainerAnimation({
		offsetTop: TOP_CONTENT_OFFSET,
	});

	const gesture = useDescriptionGestures();

	return (
		<C.Container {...props} style={[props.style, containerStyle]}>
			<C.Content>
				{!showDescription && <C.ExpandArea />}
				<C.TopContent />
				<GestureDetector gesture={gesture}>
					<View collapsable={false}>
						<BoardDescription>
							<C.Menu />
						</BoardDescription>
					</View>
				</GestureDetector>
			</C.Content>
		</C.Container>
	);
};
