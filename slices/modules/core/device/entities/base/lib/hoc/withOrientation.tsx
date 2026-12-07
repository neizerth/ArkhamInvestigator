import { selectScreenOrientationType } from "@modules/core/device/shared/lib";
import { useAppSelector } from "@shared/lib";
import type { DeviceOrientation } from "@shared/model";
import type { ComponentType } from "react";

type WithOrientationProps<Props extends object> = {
	Portrait: ComponentType<Props>;
	Landscape: ComponentType<Props>;
	defaultOrientation?: DeviceOrientation;
};

export function withOrientation<Props extends object>({
	Portrait,
	Landscape,
	defaultOrientation = "portrait",
}: WithOrientationProps<Props>) {
	function WithOrientation(props: Props) {
		const orientation =
			useAppSelector(selectScreenOrientationType) ?? defaultOrientation;
		const Component = orientation === "portrait" ? Portrait : Landscape;

		return <Component {...props} />;
	}
	const displayName = (Portrait.displayName || Portrait.name).replace(
		"Portrait",
		"",
	);
	WithOrientation.displayName = `withOrientation(${displayName})`;
	return WithOrientation;
}
