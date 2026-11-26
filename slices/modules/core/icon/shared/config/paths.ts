import { documentDirectory } from "expo-file-system/legacy";

export const getIconFontPaths = () => {
	const dir = `${documentDirectory}fonts/`;

	return {
		dir,
		font: `${dir}ArkhamIcons.ttf`,
	};
};
