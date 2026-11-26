import type {
	TouchableOpacityProps as BaseTouchableOpacityProps,
	Insets,
} from "react-native";

import { getActiveOpacity } from "@shared/lib";
import { TouchableOpacity as BaseTouchableOpacity } from "react-native";
import { usePressProps } from "../../lib";
import type { PressProps } from "../../model";

export type TouchableOpacityProps = Omit<
	BaseTouchableOpacityProps,
	| "onPress"
	| "onPressIn"
	| "onPressOut"
	| "onLongPress"
	| "onBlur"
	| "onFocus"
	| "pressRetentionOffset"
> &
	PressProps & {
		enabled?: boolean;
		// RN 0.83 ViewProps allow `null` and BlurEvent; keep spreads from ViewProps valid
		onBlur?: BaseTouchableOpacityProps["onBlur"] | null;
		onFocus?: BaseTouchableOpacityProps["onFocus"] | null;
		pressRetentionOffset?: number | Insets | null;
	};

export const TouchableOpacity = ({
	enabled = true,
	onBlur,
	onFocus,
	pressRetentionOffset,
	...props
}: TouchableOpacityProps) => {
	const pressProps = usePressProps(props);
	const activeOpacity = getActiveOpacity(enabled);
	return (
		<BaseTouchableOpacity
			activeOpacity={activeOpacity}
			{...props}
			{...pressProps}
			onBlur={onBlur ?? undefined}
			onFocus={onFocus ?? undefined}
			pressRetentionOffset={pressRetentionOffset ?? undefined}
		/>
	);
};
