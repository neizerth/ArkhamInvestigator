import { memo } from "react";

import { useTokenDetails } from "../lib";
import type { ChaosTokenDetailsProps } from "../model";
import * as C from "./ChaosTokenDetails.components";

export const ChaosTokenDetails = ({
	type,
	inputStyle,
	preview,
	incrementLongPressEnabled = true,
	...props
}: ChaosTokenDetailsProps) => {
	const { count, max, clear, onDecrement, onIncrement, onIncrementLongPress } =
		useTokenDetails({ type, incrementLongPressEnabled });

	return (
		<C.Container {...props}>
			<C.Content vertical>
				<C.Input
					vertical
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
					showValue
				/>
			</C.Content>
		</C.Container>
	);
};

export const ChaosTokenDetailsMemo = memo(ChaosTokenDetails);
