import type { PropsWithChildren } from "react";
import type { Selector } from "react-redux";
import { useAppSelector } from "../../../../lib";
import type { RootState } from "../../../../model";
export type StoreDisplayProps = PropsWithChildren & {
	selector: Selector<RootState, boolean>;

	fallback?: React.ReactNode;
};

export const StoreDisplay = ({
	selector,
	fallback,
	children,
}: StoreDisplayProps) => {
	const show = useAppSelector(selector);

	if (!show) {
		return fallback;
	}

	return children;
};
