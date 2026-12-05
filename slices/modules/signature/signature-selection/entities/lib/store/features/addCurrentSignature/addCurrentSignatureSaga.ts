import { selectDeviceNetworkId } from "@modules/core/network/shared/lib";
import {
	addSelectedSignature,
	resetCurrentSignature,
	selectCurrentImage,
	selectCurrentSignature,
	selectCurrentSignatureGroup,
	selectCurrentSkin,
} from "@modules/signature/signature-selection/shared/lib";
import type { SelectedSignature } from "@modules/signature/signature-selection/shared/model";
import { put, select, takeEvery } from "redux-saga/effects";
import { v4 } from "uuid";
import { addCurrentSignature } from "./addCurrentSignature";

function* worker() {
	const group: ReturnType<typeof selectCurrentSignatureGroup> = yield select(
		selectCurrentSignatureGroup,
	);

	const signature: ReturnType<typeof selectCurrentSignature> = yield select(
		selectCurrentSignature,
	);

	const networkId: ReturnType<typeof selectDeviceNetworkId> = yield select(
		selectDeviceNetworkId,
	);

	const image: ReturnType<typeof selectCurrentImage> =
		yield select(selectCurrentImage);

	yield put(resetCurrentSignature());

	if (!signature || !group || !image) {
		console.log("No signature or group or image");
		return;
	}

	const skin: ReturnType<typeof selectCurrentSkin> =
		yield select(selectCurrentSkin);

	// Reprints keep linked_code of the original card. The list matches group.code.
	const code = group.code;
	const signatureGroupId = group.id;

	const selection: SelectedSignature = {
		id: v4(),
		networkId,
		code,
		signature,
		skin,
		image,
		signatureGroupId,
	};

	yield put(addSelectedSignature(selection));
}

export function* addCurrentSignatureSaga() {
	yield takeEvery(addCurrentSignature.match, worker);
}
