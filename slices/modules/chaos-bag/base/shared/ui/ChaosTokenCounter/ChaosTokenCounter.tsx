import { characters } from "@shared/config";
import type { TextProps, ViewProps } from "react-native";
import * as C from "./ChaosTokenCounter.components";

export type ChaosTokenCounterProps = TextProps & {
	contentContainerStyle?: ViewProps["style"];
	value: number;
	disableZero?: boolean;
};

export const ChaosTokenCounter = ({
	value,
	contentContainerStyle,
	...props
}: ChaosTokenCounterProps) => {
	const disableZero = value === 0 && props.disableZero;

	return (
		<C.Container>
			<C.Count {...props} disableZero={disableZero}>
				{characters.multiply}
				{value}
			</C.Count>
		</C.Container>
	);
};
