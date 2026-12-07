import { always } from "ramda";
import { Fragment } from "react";
import type { TextProps, ViewProps } from "react-native";
import { useTheme } from "styled-components/native";
import * as C from "./NumericControl.components";
import { getDefaultButtonTextStyle } from "./NumericControl.styles";

export type NumericControlProps = ViewProps & {
	onIncrement: () => void;
	onIncrementLongPress?: () => void;
	onDecrement: () => void;
	onDecrementLongPress?: () => void;
	buttonStyle?: ViewProps["style"];
	decrementStyle?: ViewProps["style"];
	incrementStyle?: ViewProps["style"];
	minStyle?: ViewProps["style"];
	maxStyle?: ViewProps["style"];

	textStyle?: TextProps["style"];
	decrementTextStyle?: TextProps["style"];
	incrementTextStyle?: TextProps["style"];
	minTextStyle?: TextProps["style"];
	maxTextStyle?: TextProps["style"];
	disabledTextStyle?: TextProps["style"];

	value?: number;
	min?: number;
	max?: number;
	vertical?: boolean;
};

const disabledCallback = always(false as const);

export const NumericControl = ({
	onDecrement,
	onIncrement,
	onIncrementLongPress,
	onDecrementLongPress,
	buttonStyle,
	maxStyle,
	minStyle,
	textStyle,
	minTextStyle,
	maxTextStyle,
	decrementStyle,
	decrementTextStyle,
	incrementStyle,
	incrementTextStyle,
	disabledTextStyle,
	children,
	min = Number.NEGATIVE_INFINITY,
	max = Number.POSITIVE_INFINITY,
	value,
	...props
}: NumericControlProps) => {
	const { vertical } = props;
	const { platform } = useTheme();
	const defaultButtonTextStyle = getDefaultButtonTextStyle(platform.ios);
	const disableDecrement = typeof value === "number" && value <= min;
	const disableIncrement = typeof value === "number" && value >= max;

	const incrementButton = (
		<C.Button
			onPress={disableIncrement ? disabledCallback : onIncrement}
			onLongPress={onIncrementLongPress}
			key="increment"
			text="+"
			style={[buttonStyle, incrementStyle, disableIncrement && maxStyle]}
			textStyle={[
				defaultButtonTextStyle,
				textStyle,
				decrementTextStyle,
				disableIncrement && disabledTextStyle,
				disableIncrement && maxTextStyle,
			]}
		/>
	);

	const decrementButton = (
		<C.Button
			onPress={disableDecrement ? disabledCallback : onDecrement}
			onLongPress={onDecrementLongPress}
			key="decrement"
			text="–"
			style={[buttonStyle, decrementStyle, disableDecrement && minStyle]}
			textStyle={[
				defaultButtonTextStyle,
				textStyle,
				incrementTextStyle,
				disableDecrement && disabledTextStyle,
				disableDecrement && minTextStyle,
			]}
		/>
	);

	const child = <Fragment key="child">{children}</Fragment>;

	const components = [decrementButton, child, incrementButton];

	const renderedComponents = vertical ? components.reverse() : components;

	return <C.Container {...props}>{renderedComponents}</C.Container>;
};
