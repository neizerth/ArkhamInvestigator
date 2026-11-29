export type ProximityChangeEvent = {
	near: boolean;
	/** Raw sensor centimetres (Android). */
	value?: number;
	/** Sensor maximumRange (Android). */
	maxRange?: number;
	/** Whether PROXIMITY_SCREEN_OFF wake lock is held (Android). */
	wakeLockHeld?: boolean;
	/** Number of native sensor callbacks since activate. */
	eventCount?: number;
};

export type ProximitySensorInfo = {
	available: boolean;
	name?: string;
	vendor?: string;
	maxRange?: number;
	wakeup?: boolean;
	wakeLockSupported?: boolean;
};

export type ProximityScreenModuleEvents = {
	onProximityChange: (event: ProximityChangeEvent) => void;
};
