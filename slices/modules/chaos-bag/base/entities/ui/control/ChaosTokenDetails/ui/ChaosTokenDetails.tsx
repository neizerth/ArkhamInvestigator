import { withLayoutDirection } from "@shared/lib";
import { ChaosTokenDetailsMemo as Horizontal } from "./ChaosTokenDetails.horizontal";
import { ChaosTokenDetailsMemo as Vertical } from "./ChaosTokenDetails.vertical";

export const ChaosTokenDetails = withLayoutDirection({
	Vertical,
	Horizontal,
});
