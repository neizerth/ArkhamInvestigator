import { documentDirectory } from "expo-file-system";

export const getIconFontPaths = () => {
	const dir = `${documentDirectory}fonts/`;

	return {
		dir,
		font: `${dir}ArkhamIcons.ttf`,
	};
};
