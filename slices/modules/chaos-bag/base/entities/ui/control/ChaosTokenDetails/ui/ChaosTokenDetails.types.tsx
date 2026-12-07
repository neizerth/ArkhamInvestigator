import type { ChaosTokenType } from "@modules/chaos-bag/base/shared/model";
import type { ViewProps } from "react-native";

export type ChaosTokenDetailsProps = ViewProps & {
	type: ChaosTokenType;
	preview?: boolean;
	inputStyle?: ViewProps["style"];
	incrementLongPressEnabled?: boolean;
	vertical?: boolean;
};
