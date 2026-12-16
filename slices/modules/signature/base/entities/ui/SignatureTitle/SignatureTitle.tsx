import { ArtworksFragment } from "@modules/core/theme/shared/ui";
import { useSwipe } from "@modules/core/touch/shared/lib";
import { type WithSizeOptions, formatGameText, withRatio } from "@shared/lib";
import type { BoxBounds, PropsWithFaction } from "@shared/model";
import type { ImageBackgroundProps } from "@shared/ui";
import { memo, useMemo } from "react";
import type { ViewStyle } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useTheme } from "styled-components/native";
import * as C from "./SignatureTitle.components";
import { getTitleStyle, signatureTitleSize } from "./SignatureTitle.styles";

type PressCallback = () => void;

export type SignatureTitleProps = Omit<ImageBackgroundProps, "source"> &
	WithSizeOptions &
	BoxBounds &
	SignatureTitleBaseProps & {
		contentContainerStyle?: ViewStyle;
		onTitlePress?: PressCallback;
		onPress?: PressCallback;
		onNextPress?: PressCallback;
		onPrevPress?: PressCallback;
		showArrows?: boolean;
		pressable?: boolean;
	};

export type SignatureTitleBaseProps = PropsWithFaction & {
	entityId: number;
	single: boolean;
	parallel: boolean;
	unique: boolean;
	name: string;
	subname: string;
	language: string;
};

export const SignatureTitle = (props: SignatureTitleProps) => {
	const {
		contentContainerStyle,
		showArrows = true,
		pressable = false,
		faction,
		parallel,
		onPrevPress,
		onNextPress,
		onTitlePress,
		onPress,
		unique,
		entityId,
		single,
	} = props;

	const name = formatGameText(props.name);
	const subname = formatGameText(props.subname);

	const theme = useTheme();
	const { width, height } = withRatio(signatureTitleSize.ratio, props);
	const style = getTitleStyle({ ...props, theme, height });

	const showId = !unique && !single;

	const isLargeName = name.length > 15;

	const swipeLeft = useSwipe({
		direction: "left",
		onSwipe: onNextPress,
	});

	const swipeRight = useSwipe({
		direction: "right",
		onSwipe: onPrevPress,
	});

	const gestures = useMemo(
		() => [swipeLeft, swipeRight],
		[swipeLeft, swipeRight],
	);

	const gesture = Gesture.Exclusive(...gestures);

	return (
		<C.Container style={[contentContainerStyle]}>
			<C.Background
				width={width}
				height={height}
				faction={faction}
				parallel={parallel}
				style={[props.style, style.background]}
			>
				<C.Activation onPress={onPress} />
				<C.Title style={style.title}>
					<C.TitleContainer>
						{showArrows && (
							<C.Left
								onPress={onPrevPress}
								style={style.arrow}
								compact={isLargeName}
							>
								<C.Arrow parallel={parallel} />
							</C.Left>
						)}

						<GestureDetector gesture={gesture}>
							<C.TitleContent
								style={style.titleContent}
								enabled={pressable}
								onPress={onTitlePress}
							>
								{unique && (
									<ArtworksFragment>
										<C.Unique style={style.unique} />
									</ArtworksFragment>
								)}

								<C.TitleText style={style.titleText}>{name}</C.TitleText>

								{showId && <C.Id style={style.id}> ({entityId})</C.Id>}
							</C.TitleContent>
						</GestureDetector>

						{showArrows && (
							<C.Right
								onPress={onNextPress}
								style={style.arrow}
								compact={isLargeName}
							>
								<C.RightArrow>
									<C.Arrow parallel={parallel} />
								</C.RightArrow>
							</C.Right>
						)}
					</C.TitleContainer>
				</C.Title>
				<C.Subtitle style={style.subtitle}>
					<C.SubtitleText style={style.subtitleText}>{subname}</C.SubtitleText>
				</C.Subtitle>
			</C.Background>
		</C.Container>
	);
};

export const SignatureTitleMemo = memo(SignatureTitle);
