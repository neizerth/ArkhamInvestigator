import {
	addSingleChaosToken,
	removeChaosTokens,
	selectChaosTokenCountByType,
} from "@modules/chaos-bag/base/entities/lib";
import { selectMaxChaosTokenCount } from "@modules/chaos-bag/base/shared/lib";
import type { ChaosTokenType } from "@modules/chaos-bag/base/shared/model";
import { useAppDispatch, useAppSelector } from "@shared/lib";
import { useCallback } from "react";

type UseTokenDetailsOptions = {
	type: ChaosTokenType;
	incrementLongPressEnabled?: boolean;
};

export const useTokenDetails = ({
	type,
	incrementLongPressEnabled = true,
}: UseTokenDetailsOptions) => {
	const dispatch = useAppDispatch();
	const count = useAppSelector(selectChaosTokenCountByType(type));
	const max = useAppSelector(selectMaxChaosTokenCount(type));

	const canAdd = count < max;
	const canRemove = count > 0;

	const clear = useCallback(() => {
		dispatch(
			removeChaosTokens({
				removeType: "all",
				boardId: "current",
				type,
			}),
		);
	}, [dispatch, type]);

	const onDecrement = useCallback(() => {
		if (!canRemove) {
			return false;
		}
		dispatch(
			removeChaosTokens({
				removeType: "type",
				boardId: "current",
				type,
			}),
		);
	}, [dispatch, canRemove, type]);

	const onIncrement = useCallback(() => {
		if (!canAdd) {
			return false;
		}

		dispatch(
			addSingleChaosToken({
				boardId: "current",
				type,
			}),
		);
	}, [dispatch, canAdd, type]);

	const canIncrementLongPress = incrementLongPressEnabled && canAdd;

	const onIncrementLongPress = useCallback(() => {
		if (!canIncrementLongPress) {
			return false;
		}
		dispatch(
			addSingleChaosToken({
				boardId: "current",
				type,
				sealed: true,
			}),
		);
	}, [dispatch, type, canIncrementLongPress]);

	return {
		count,
		max,
		canAdd,
		canRemove,
		clear,
		onDecrement,
		onIncrement,
		onIncrementLongPress,
	};
};
