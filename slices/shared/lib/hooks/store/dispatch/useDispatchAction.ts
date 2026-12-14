import { useCallback } from "react";
import type {
	AppActionCreator,
	AppActionCreatorWithoutPayload,
} from "../../../../model";
import { useAppDispatch } from "./useAppDispatch";

export function useDispatchAction(
	actionCreator: AppActionCreatorWithoutPayload,
): () => void;
export function useDispatchAction<T>(
	actionCreator: AppActionCreator<T>,
): (value: T) => void;
export function useDispatchAction<T>(
	actionCreator: AppActionCreatorWithoutPayload | AppActionCreator<T>,
) {
	const dispatch = useAppDispatch();

	return useCallback(
		(value?: T) => {
			if (actionCreator.length === 0) {
				dispatch((actionCreator as AppActionCreatorWithoutPayload)());
				return;
			}

			dispatch((actionCreator as AppActionCreator<T>)(value as T));
		},
		[actionCreator, dispatch],
	);
}
