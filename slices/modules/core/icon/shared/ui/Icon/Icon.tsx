import {
	getIconScale,
	selectIconFontFamily,
	selectIconMapping,
} from "@modules/core/icon/shared/lib";
import { useAppSelector } from "@shared/lib/hooks/store/useAppSelector";
import { scaleFontFromStyle } from "@shared/lib/ui/scaleFontFromStyle";
import type { IconScaleType, PropsWithStroke } from "@shared/model";
import {
	UnscaledText,
	type UnscaledTextProps,
} from "@shared/ui/behavior/UnscaledText";

export type IconProps = UnscaledTextProps &
	PropsWithStroke & {
		icon: string;
		scaleType?: IconScaleType;
	};

export type DefinedIconProps = Omit<IconProps, "icon">;

export const Icon = ({ icon, style, scaleType, ...props }: IconProps) => {
	const mapping = useAppSelector(selectIconMapping);
	const fontFamily = useAppSelector(selectIconFontFamily);
	const item = mapping[icon];

	if (!item) {
		// console.warn(`icon ${icon} not found`);
		return null;
	}

	const contents = String.fromCharCode(item.code);

	const scale = getIconScale(item, scaleType);

	const { scaledFontSize } = scaleFontFromStyle(scale, style);

	const fontSizeStyles = {
		fontFamily,
		fontSize: scaledFontSize,
	};

	return (
		<UnscaledText {...props} style={[style, fontSizeStyles]}>
			{contents}
		</UnscaledText>
	);
};
