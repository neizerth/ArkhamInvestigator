import type { ViewProps } from "react-native-svg/lib/typescript/fabric/utils";
import * as C from "./LandscapeLayout.components";

export const LandscapeLayout = (props: ViewProps) => {
	return (
		<C.Container {...props}>
			<C.TopBar />
		</C.Container>
	);
};
