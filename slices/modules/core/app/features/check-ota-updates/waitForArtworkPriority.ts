import { appUpdatesCheckFailed } from "@modules/core/app/entities/checkAppUpdates";
import {
	selectExternalImagesLoadSettled,
	selectExternalImagesReady,
	setExternalImagesLoadSettled,
	setExternalImagesReady,
} from "@modules/core/assets/base/shared/lib";
import { selectArtworksEnabled } from "@modules/core/theme/shared/lib";
import type { Action } from "@reduxjs/toolkit";
import { cancel, fork, join, select, take } from "redux-saga/effects";

const isArtworkSignal = (action: unknown) =>
	setExternalImagesReady.match(action) ||
	setExternalImagesLoadSettled.match(action) ||
	appUpdatesCheckFailed.match(action);

function* artworkLoadDoesNotBlockOta(): Generator {
	const enabled: ReturnType<typeof selectArtworksEnabled> = yield select(
		selectArtworksEnabled,
	);
	if (!enabled) {
		return true;
	}

	const ready: ReturnType<typeof selectExternalImagesReady> = yield select(
		selectExternalImagesReady,
	);
	if (ready) {
		return true;
	}

	const settled: ReturnType<typeof selectExternalImagesLoadSettled> =
		yield select(selectExternalImagesLoadSettled);
	return Boolean(settled);
}

function* takeArtworkSignal(): Generator {
	return yield take(isArtworkSignal);
}

/** Artwork download owns the loader until this launch's sync finishes. */
export function* waitForArtworkPriority(): Generator {
	while (true) {
		const pending = yield fork(takeArtworkSignal);

		if (yield* artworkLoadDoesNotBlockOta()) {
			yield cancel(pending);
			return;
		}

		const action: Action = yield join(pending);
		if (appUpdatesCheckFailed.match(action)) {
			return;
		}
	}
}
