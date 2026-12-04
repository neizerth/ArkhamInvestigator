import type { Action } from "redux";
import { fork, take } from "redux-saga/effects";

/**
 * Forks a listener that runs `worker` for the first matching action only.
 * Extra arguments are passed before the action. The caller is not blocked.
 */
export const takeOnce = <A extends Action, const Args extends unknown[]>(
	pattern: (action: Action) => action is A,
	worker: (...workerArgs: [...Args, A]) => unknown,
	...args: Args
) =>
	fork(function* (): Generator {
		const action: A = yield take(pattern);
		yield fork(worker, ...args, action);
	});
