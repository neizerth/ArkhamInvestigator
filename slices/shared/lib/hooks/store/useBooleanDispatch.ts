import type { ActionCreatorWithPayload } from "@reduxjs/toolkit";
import { useMemo } from "react";
import type { AppThunk } from "../../../model";
import { useAppDispatch } from "./dispatch/useAppDispatch";

type ActionCreator =
	| ActionCreatorWithPayload<boolean>
	| ((value: boolean) => AppThunk);
export const useBooleanDispatch = (setValue: ActionCreator) => {
	const dispatch = useAppDispatch();

	return useMemo(
		() => ({
			put: setValue,
			on: () => dispatch(setValue(true)),
			off: () => dispatch(setValue(false)),
		}),
		[dispatch, setValue],
	);
};
