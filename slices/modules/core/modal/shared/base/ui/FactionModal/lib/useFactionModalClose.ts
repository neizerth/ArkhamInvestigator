import { keyCode } from "@modules/core/device/shared/config";
import { useKeyPress } from "@modules/core/device/shared/lib";
import { useAppDispatch } from "@shared/lib";
import { useCallback } from "react";
import { closeModal } from "../../../lib";

export function useFactionModalClose(onClose?: () => void) {
	const dispatch = useAppDispatch();

	const close = useCallback(() => {
		onClose?.();
		dispatch(
			closeModal({
				source: "ui",
			}),
		);
	}, [onClose, dispatch]);

	useKeyPress({ key: keyCode.close, callback: close });

	return close;
}
