import { useKeyEvent } from "expo-key-event";
import { useEffect } from "react";

export type UseKeyPressOptions = {
	key: string | string[];
	callback?: () => void;
};
export function useKeyPress({ key, callback }: UseKeyPressOptions) {
	const { keyEvent } = useKeyEvent();

	const keys = Array.isArray(key) ? key : [key];

	const isMatch = keyEvent?.key && keys.includes(keyEvent?.key);

	useEffect(() => {
		if (isMatch) {
			callback?.();
		}
	}, [isMatch, callback]);
}
