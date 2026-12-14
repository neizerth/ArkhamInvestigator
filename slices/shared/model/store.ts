import type {
	Action,
	ActionCreator,
	ActionCreatorWithPayload,
	ActionCreatorWithoutPayload,
	PayloadAction,
	PayloadActionCreator,
	ThunkAction,
} from "@reduxjs/toolkit";
import type { TakeableChannel } from "redux-saga";
import type {
	RootState as StoreRootState,
	createStore,
} from "../lib/store/store";

export type AppThunk<
	ReturnType = void,
	BasicAction extends Action = Action,
> = ThunkAction<ReturnType, RootState, unknown, BasicAction>;

export type PropwWithState<T> = {
	state: T;
};

export type AppSelector<ReturnType = unknown> = (
	state: RootState,
) => ReturnType;

// Infer the type of makeStore
export type AppStore = ReturnType<typeof createStore>["store"];
export type RootState = StoreRootState;
export type AppDispatch = AppStore["dispatch"];
export type AppThunkCreator = ActionCreator<AppThunk>;
export type AppActionCreator<T> =
	| ActionCreatorWithPayload<T>
	| ((value: T) => AppThunk);

export type AppActionCreatorWithoutPayload =
	| ActionCreatorWithoutPayload
	| (() => AppThunk);

export type StateReducer<S, P> = (
	state: S,
	action: PayloadAction<P>,
) => S | void;

export type ActionCreatorPayload<ActionCreator> =
	ActionCreator extends PayloadActionCreator<infer P> ? P : never;

export type ReducerPayload<R> = R extends (
	state: infer _S,
	action: infer A,
) => unknown
	? A extends { payload: infer P }
		? P
		: never
	: never;

export type ActionWithMeta<
	T extends string,
	M = object,
	P = unknown,
> = Action<T> & {
	payload?: P;
	meta?: M;
};

export type ChannelMessage<T> = T extends TakeableChannel<infer M> ? M : never;
