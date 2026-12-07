import { characters } from "@shared/config";
import { memo } from "react";
import { useTokenDetails } from "../lib/useTokenDetails";
import type { ChaosTokenDetailsProps } from "../model";
import * as C from "./ChaosTokenDetails.components";
import { ChaosTokenDetailsPreview as PreviewList } from "./ChaosTokenDetailsPreview";

const MAX_PREVIEW_COUNT = 4;

export const ChaosTokenDetails = ({
	type,
	inputStyle,
	preview,
	incrementLongPressEnabled = true,
	vertical,
	...props
}: ChaosTokenDetailsProps) => {
	const { count, max, clear, onDecrement, onIncrement, onIncrementLongPress } =
		useTokenDetails({ type, incrementLongPressEnabled });

	const previewTokens = count > MAX_PREVIEW_COUNT;
	const maxPreviewCount = previewTokens ? 1 : count;

	return (
		<C.Container {...props}>
			<C.Content>
				<C.Input
					style={inputStyle}
					type={type}
					value={count}
					min={0}
					max={max}
					onDecrement={onDecrement}
					onIncrement={onIncrement}
					onIncrementLongPress={onIncrementLongPress}
					onDecrementLongPress={clear}
					onLongPress={clear}
					showValue={!preview}
				/>
				{preview && count > 0 && (
					<C.Preview>
						{previewTokens && (
							<C.Count>
								{characters.multiply}
								{count}
							</C.Count>
						)}

						<PreviewList
							type={type}
							count={maxPreviewCount}
							onPress={onDecrement}
							onLongPress={clear}
						/>
					</C.Preview>
				)}
			</C.Content>
		</C.Container>
	);
};

export const ChaosTokenDetailsMemo = memo(ChaosTokenDetails);
