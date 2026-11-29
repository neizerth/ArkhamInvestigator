import { NativeModule, registerWebModule } from "expo";

import type {
	ProximityScreenModuleEvents,
	ProximitySensorInfo,
} from "./ProximityScreen.types";

class ProximityScreenModule extends NativeModule<ProximityScreenModuleEvents> {
	async isAvailableAsync(): Promise<boolean> {
		return false;
	}

	async getSensorInfoAsync(): Promise<ProximitySensorInfo> {
		return { available: false };
	}

	isActivated(): boolean {
		return false;
	}

	getProximityState(): boolean {
		return false;
	}

	async activate(): Promise<void> {
		// no-op on web
	}

	async deactivate(): Promise<void> {
		// no-op on web
	}

	async setBlanked(_blanked: boolean): Promise<void> {
		// no-op on web
	}
}

export default registerWebModule(ProximityScreenModule, "ProximityScreen");
