import { Icon } from "@modules/core/icon/shared/ui";
import type { HTMLReactParserOptions } from "html-react-parser";
import { omit } from "ramda";
import { Fragment } from "react";
import { Platform, StyleSheet, type TextProps } from "react-native";
import type { TextStyle } from "react-native";
import { v4 } from "uuid";
import { font } from "../../../../config";
import { iconMapping } from "../config";
import type { ComponentStyleMap } from "../model";
import * as C from "../ui/ArkhamDBText/ArkhamDBText.components";
import { getNodeContents } from "./getNodeContents";

const ios = Platform.OS === "ios";

type GetLibraryOptions = {
	componentStyles?: ComponentStyleMap;
	props: TextProps;
};
export const getLibrary = ({
	componentStyles,
	props,
}: GetLibraryOptions): HTMLReactParserOptions["library"] => ({
	cloneElement(...args) {
		return <Fragment />;
	},
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	createElement(type, createElementProps: any, ...children) {
		const componentStyle = componentStyles?.[type];
		const tokenStyle = componentStyles?.[`${type}Token`];

		// @ts-ignore
		const elementProps = omit(["key"], createElementProps);

		const mergedProps = {
			...props,
			...elementProps,
		};

		const mergedStyles = [props.style, componentStyle];

		const textStyle = [props.style, componentStyles?.text];

		if (type === "content") {
			return <Fragment key={v4()}>{children}</Fragment>;
		}

		const textContent = getNodeContents({
			children,
			style: textStyle,
			tokenStyle,
			props,
		});

		if (type === "p") {
			return (
				<C.Paragraph
					key={v4()}
					{...elementProps}
					style={[componentStyles?.paragraph]}
				>
					{textContent}
				</C.Paragraph>
			);
		}

		if (type === "img") {
			const { src, ...rest } = elementProps;
			const fontSize =
				StyleSheet.flatten<TextStyle>(mergedStyles).fontSize ??
				font.size.default;

			const style = [
				...mergedStyles,
				elementProps.style,
				{
					height: fontSize,
					minWidth: fontSize,
				},
			];
			return (
				<C.Image key={v4()} source={{ uri: src }} {...rest} style={style} />
			);
		}

		if (type === "nobr") {
			const textContent = getNodeContents({
				children,
				style: textStyle,
				tokenStyle,
				props,
				breakSentence: false,
			});

			return (
				<C.Word
					key={v4()}
					{...elementProps}
					style={[componentStyles?.word, componentStyles?.nobr]}
				>
					{textContent}
				</C.Word>
			);
		}

		if (type === "icon") {
			if (
				!elementProps ||
				!("icon" in elementProps) ||
				typeof elementProps.icon !== "string"
			) {
				return <C.Text key={v4()} />;
			}
			const { icon } = elementProps;
			const value = iconMapping[icon] || icon;
			const iconStyle = componentStyles?.[`icon_${icon}`];
			const iconTokenStyle = componentStyles?.[`iconToken_${icon}`];

			const zhc = typeof createElementProps?.zhColon !== "undefined";

			return (
				<Fragment key={v4()}>
					<C.Token style={[tokenStyle, iconTokenStyle]}>
						<Icon
							{...mergedProps}
							icon={value}
							style={[
								mergedStyles,
								iconStyle,
								zhc && componentStyles?.colonIcon,
							]}
							scaleType={false}
						/>
					</C.Token>
					{textContent}
				</Fragment>
			);
		}

		const content = getNodeContents({
			children,
			props: mergedProps,
			style: mergedStyles.flat(),
		});

		return (
			<C.Word key={v4()} style={componentStyles?.word}>
				{content}
			</C.Word>
		);
	},
	isValidElement: () => true,
});
