import type { ViewProps } from "react-native-svg/lib/typescript/fabric/utils";
import { landscapeGrid as G } from "../../../../../config";
import * as C from "./LandscapeLayout.components";

export const LandscapeLayout = (props: ViewProps) => {
	return (
		<C.Container {...props}>
			<C.TopBar />
			<C.Main>
				<C.Left>
					<C.Title width={G.title} />
				</C.Left>
				<C.Center>
					<C.Skills width={G.center} />
				</C.Center>
				{/* <C.Right></C.Right> */}
			</C.Main>
		</C.Container>
	);
};
