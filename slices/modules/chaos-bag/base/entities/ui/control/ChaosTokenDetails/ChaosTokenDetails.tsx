import { ChaosTokenDetailsMemo as ChaosTokenDetailsHorizontal } from "./ChaosTokenDetails.horizontal";
import type { ChaosTokenDetailsProps } from "./ChaosTokenDetails.types";
import { ChaosTokenDetailsMemo as ChaosTokenDetailsVertical } from "./ChaosTokenDetails.vertical";

export const ChaosTokenDetails = ({
	vertical,
	...props
}: ChaosTokenDetailsProps) => {
	if (vertical) {
		return <ChaosTokenDetailsVertical {...props} />;
	}
	return <ChaosTokenDetailsHorizontal {...props} />;
};
