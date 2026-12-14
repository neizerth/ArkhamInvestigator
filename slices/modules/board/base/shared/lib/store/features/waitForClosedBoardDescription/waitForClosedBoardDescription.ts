import { descriptionHidden } from "@modules/board/base/entities/description/lib";
import {
	selectShowDescription,
	setShowDescription,
} from "@modules/board/base/shared/lib";
import { selectIsLandscape } from "@modules/core/device/shared/lib";
import { put, select, take } from "redux-saga/effects";

export function* waitForClosedBoardDescription() {
	const isLandscape: ReturnType<typeof selectIsLandscape> =
		yield select(selectIsLandscape);

	if (isLandscape) {
		return;
	}

	const descriptionShown: ReturnType<typeof selectShowDescription> =
		yield select(selectShowDescription);

	if (!descriptionShown) {
		return;
	}

	yield put(setShowDescription(false));
	yield take(descriptionHidden);
}
