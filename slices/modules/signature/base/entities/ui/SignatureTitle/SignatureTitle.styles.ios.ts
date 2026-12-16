import { Arkhamic, CrimsonPro, EBGaramond, FZLiBian } from "@assets/fonts";
import { Conkordia } from "@assets/fonts";
import { SanCn } from "@assets/fonts";
import { createBox, getKeyConfig } from "@shared/lib";
import type { PropsWithFaction } from "@shared/model";
import { mergeDeepRight } from "ramda";
import type { TextStyle, ViewStyle } from "react-native";
import type { DefaultTheme } from "styled-components/native";

type GetTitleStyleOptions = PropsWithFaction & {
	height: number;
	language?: string;
	parallel?: boolean;
	theme: DefaultTheme;
};

type ReturnStyle = {
	background: ViewStyle;
	title: ViewStyle;
	titleText: TextStyle;
	titleContent: ViewStyle;
	subtitle: ViewStyle;
	subtitleText: TextStyle;
	arrow: ViewStyle;
	unique: TextStyle;
	id: TextStyle;
};

export const getTitleStyle = (options: GetTitleStyleOptions) => {
	const { height, language, faction, parallel, theme } = options;
	const vh = height / 100;
	const textColor = parallel ? theme.color.white : theme.color.text;

	const defaultFactionStyle = getKeyConfig<Partial<ReturnStyle>>({
		default: {
			titleText: {
				fontFamily: Arkhamic.regular,
				fontSize: 45 * vh,
			},
			subtitleText: {
				fontFamily: CrimsonPro.bold,
				fontSize: 22 * vh,
			},
			id: {
				fontSize: 30 * vh,
			},
			unique: {
				fontSize: 25 * vh,
			},
			title: {
				paddingTop: "2.3%",
			},
			background: {
				gap: "2%",
			},
		},
		seeker: {
			title: {
				paddingTop: "3%",
				height: "57%",
			},
			subtitle: {
				top: "-2%",
				height: "40%",
			},
			background: {
				gap: 0,
			},
		},
		guardian: {
			background: {
				gap: 0,
			},
			subtitle: {
				height: "40%",
			},
		},
		neutral: {
			background: {
				gap: "10%",
			},
		},
		rogue: {
			background: {
				gap: "0.5%",
			},
			title: {
				paddingTop: "2.5%",
			},
		},
		mystic: {
			title: {
				paddingTop: "2%",
				height: "53%",
			},
			background: {
				gap: 0,
			},
		},
		survivor: {
			background: {
				gap: 0,
			},
		},
	});

	const getRUStyle = getKeyConfig<Partial<ReturnStyle>>({
		default: {
			background: {
				gap: 0,
			},
			title: {
				paddingTop: "1%",
				height: "57.5%",
			},
			titleText: {
				fontFamily: Conkordia.regular,
				fontSize: 43 * vh,
			},
			subtitleText: {
				fontFamily: EBGaramond.bold,
			},
			unique: {
				fontSize: 23 * vh,
			},
			subtitle: {
				paddingTop: "1.3%",
			},
		},
		seeker: {
			title: {
				paddingTop: "1.5%",
				height: "52%",
			},
			unique: {
				marginTop: "4%",
			},
			subtitle: {
				paddingTop: "0%",
				height: "38%",
			},
			arrow: {
				transform: [{ translateY: 2 }],
			},
		},
		rogue: {
			title: {
				paddingTop: "1.5%",
			},
			unique: {
				marginTop: "1%",
			},
		},
		mystic: {
			title: {
				height: "56%",
			},
		},
		neutral: {
			background: {
				gap: "5%",
			},
		},
	});

	const getKOStyle = getKeyConfig<Partial<ReturnStyle>>({
		default: {
			background: {
				gap: "5%",
			},
			title: {
				paddingTop: "2%",
			},
			titleText: {
				fontFamily: SanCn.bold,
				fontSize: 38 * vh,
			},
			subtitleText: {
				fontFamily: SanCn.bold,
				fontSize: 20 * vh,
			},
			unique: {
				marginTop: 0,
			},
		},
		seeker: {
			title: {
				paddingTop: "2.5%",
			},
		},
		rogue: {
			background: {
				gap: "4%",
			},
		},
		mystic: {
			background: {
				gap: "4%",
			},
		},
		survivor: {
			background: {
				gap: "4%",
			},
		},
		neutral: {
			background: {
				gap: "10%",
			},
			title: {
				paddingTop: "1%",
			},
		},
	});

	const getZHStyle = getKeyConfig<Partial<ReturnStyle>>({
		default: {
			background: {
				gap: "1%",
			},
			title: {
				paddingTop: "1.5%",
			},
			titleText: {
				fontFamily: FZLiBian.regular,
				fontSize: 38 * vh,
			},
			subtitleText: {
				fontFamily: FZLiBian.regular,
				fontSize: 28 * vh,
			},
			unique: {
				marginTop: "0.5%",
			},
		},
		guardian: {
			unique: {
				marginTop: "1.5%",
			},
		},
		seeker: {
			title: {
				paddingTop: "1.5%",
			},
		},
		rogue: {
			background: {
				gap: 0,
			},
		},
		mystic: {
			title: {
				paddingTop: "1%",
			},
			background: {
				gap: 0,
			},
		},
		survivor: {
			title: {
				paddingTop: "1%",
			},
			background: {
				gap: 0,
			},
		},
		neutral: {
			title: {
				paddingTop: "1.5%",
			},
			background: {
				gap: "9%",
			},
		},
	});

	const zhStyle = getZHStyle(faction);

	const getLocaleStyle = getKeyConfig<Partial<ReturnStyle>>({
		default: defaultFactionStyle(faction),
		ru: getRUStyle(faction),
		ko: getKOStyle(faction),
		zh: zhStyle,
		"zh-cn": zhStyle,
	});

	const getFactiionStyle = getKeyConfig({
		default: {},
		neutral: {
			subtitle: {
				paddingTop: 1,
			},
		},
		seeker: {
			subtitle: {
				paddingTop: "2%",
			},
		},
	});
	const factionStyle = getFactiionStyle(faction);

	const localeStyle = getLocaleStyle(language);

	const background: ViewStyle = {
		gap: "8%",
	};
	const title: ViewStyle = {
		paddingTop: "0.5%",
		height: "54%",
	};
	const titleContent: ViewStyle = {
		gap: 2 * vh * theme.font.scale,
	};
	const subtitle: ViewStyle = {
		height: "35%",
		paddingTop: "2.3%",
	};
	const titleText: TextStyle = {
		color: textColor,
	};
	const subtitleText: TextStyle = {
		color: textColor,
	};

	const unique: TextStyle = {
		marginTop: "0%",
		color: textColor,
	};

	const id: TextStyle = {
		color: theme.color.dark10,
	};

	const base = {
		background,
		title,
		titleContent,
		titleText,
		subtitle,
		subtitleText,
		unique,
		id,
	};

	return mergeDeepRight(
		mergeDeepRight(base, localeStyle),
		factionStyle,
	) as ReturnStyle;
};

export const signatureTitleSize = createBox({
	width: 618,
	height: 107,
});
