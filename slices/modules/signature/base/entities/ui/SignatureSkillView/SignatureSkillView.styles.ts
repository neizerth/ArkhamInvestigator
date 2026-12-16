import { createBox } from "@shared/lib";
import type { ViewStyle } from "react-native";
const { round: rnd, floor } = Math;
export const getSkillsStyle = (width: number): ViewStyle => {
	const vw = width / 100;
	return {
		paddingLeft: rnd(vw * 5),
		paddingRight: rnd(vw * 5),
		paddingTop: rnd(vw * 2),
		paddingBottom: rnd(vw * 2.5),
		gap: floor(4 * vw),
	};
};

const size = createBox({
	width: 510,
	height: 110,
});

export const signatureSkillViewStyle = {
	...size,
	marginLeft: -20,
	padding: {
		horizontal: 12 / size.width,
		vertical: 26 / size.width,
	},
};
