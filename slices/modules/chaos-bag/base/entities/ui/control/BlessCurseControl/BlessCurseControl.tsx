import type { ViewProps } from "react-native";
import * as C from "./BlessCurseControl.components";

export type BlessCurseControlProps = ViewProps & {
	incrementLongPressEnabled?: boolean;
	vertical?: boolean;
};

export const BlessCurseControl = ({
	incrementLongPressEnabled = false,
	...props
}: BlessCurseControlProps) => {
	const { vertical } = props;
	return (
		<C.Container {...props}>
			<C.Token
				type="bless"
				vertical={vertical}
				incrementLongPressEnabled={incrementLongPressEnabled}
			/>
			<C.Token
				type="curse"
				vertical={vertical}
				incrementLongPressEnabled={incrementLongPressEnabled}
			/>
		</C.Container>
	);
};
