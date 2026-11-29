import { NativeModule, requireNativeModule } from "expo";

import type {
	ProximityScreenModuleEvents,
	ProximitySensorInfo,
} from "./ProximityScreen.types";

declare class ProximityScreenModule extends NativeModule<ProximityScreenModuleEvents> {
	isAvailableAsync(): Promise<boolean>;
	getSensorInfoAsync(): Promise<ProximitySensorInfo>;
	isActivated(): boolean;
	getProximityState(): boolean;
	activate(): Promise<void>;
	deactivate(): Promise<void>;
	/** Force native black overlay + brightness (Android diagnostics). */
	setBlanked(blanked: boolean): Promise<void>;
}

export default requireNativeModule<ProximityScreenModule>("ProximityScreen");
