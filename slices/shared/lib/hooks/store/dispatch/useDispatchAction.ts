import { useCallback } from "react";
import type { AppActionCreator } from "../../../../model";
import { useAppDispatch } from "./useAppDispatch";

export const useDispatchAction = <T>(actionCreator: AppActionCreator<T>) => {
	const dispatch = useAppDispatch();

	return useCallback(
		(value: T) => {
			dispatch(actionCreator(value));
		},
		[actionCreator, dispatch],
	);
};
