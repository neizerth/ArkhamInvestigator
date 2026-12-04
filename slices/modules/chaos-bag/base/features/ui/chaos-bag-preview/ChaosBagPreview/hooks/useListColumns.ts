import { useWindowDimensions } from "react-native";
import { useTheme } from "styled-components/native";

export const useListColumns = () => {
	const theme = useTheme();
	const window = useWindowDimensions();
	const width = window.width - theme.size.gap.default * 4;
	const tokenSize = 64;
	const columns = Math.round(width / tokenSize);

	return columns;
};
