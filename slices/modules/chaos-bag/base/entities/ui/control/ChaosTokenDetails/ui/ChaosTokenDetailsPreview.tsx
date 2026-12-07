import type { ChaosTokenType } from "@modules/chaos-bag/base/shared/model";
import { range } from "ramda";
import { useMemo } from "react";
import * as C from "./ChaosTokenDetails.components";

type ChaosTokenDetailsPreviewProps = {
	vertical?: boolean;
	type: ChaosTokenType;
	count: number;
	onPress?: () => void;
	onLongPress?: () => void;
};

export const ChaosTokenDetailsPreview = ({
	vertical,
	type,
	count,
	onPress,
	onLongPress,
}: ChaosTokenDetailsPreviewProps) => {
	const list = useMemo(() => range(0, count), [count]);

	return (
		<C.TokenList vertical={vertical}>
			{list.map((key) => (
				<C.Token
					key={key}
					onPress={onPress}
					onLongPress={onLongPress}
					activeOpacity={1}
				>
					<C.TokenIcon type={type} />
				</C.Token>
			))}
		</C.TokenList>
	);
};
