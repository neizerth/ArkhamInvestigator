import type { ChaosTokenType } from "@modules/chaos-bag/base/shared/model";
import type { NumericControlProps } from "@shared/ui";
import * as C from "./ChaosTokenInput.components";

export type ChaosTokenInputProps = NumericControlProps & {
	type: ChaosTokenType;
	onLongPress?: () => void;
	onPress?: () => void;
	showValue?: boolean;
	sealedCount?: number;
	vertical?: boolean;
	prepend?: React.ReactNode;
	append?: React.ReactNode;
};

export const ChaosTokenInput = ({
	type,
	showValue,
	children,
	prepend,
	append,
	...props
}: ChaosTokenInputProps) => {
	const { vertical } = props;
	const {
		value = 0,
		onIncrement,
		onDecrement,
		onLongPress = onDecrement,
		onPress = onIncrement,
		sealedCount = 0,
	} = props;

	return (
		<C.Control {...props}>
			<C.Content vertical={vertical} showValue={showValue}>
				{showValue && (
					<C.Button onPress={onDecrement}>
						<C.Value value={value} disableZero={vertical} />
					</C.Button>
				)}
				{prepend}
				<C.Button
					onPress={onPress}
					onLongPress={onLongPress}
					activeOpacity={0.8}
				>
					<C.Token type={type} sealedCount={sealedCount} />
					{children}
				</C.Button>
				{append}
			</C.Content>
		</C.Control>
	);
};
