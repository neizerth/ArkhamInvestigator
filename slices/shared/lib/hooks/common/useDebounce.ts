import { useMemo } from "react";
import type { GenericFunction } from "../../../model";
import { debounce } from "../../util";

export const useDebounce = <T extends GenericFunction>(
	func: T,
	wait: number,
) => {
	return useMemo(() => {
		return debounce(func, wait);
	}, [func, wait]);
};
