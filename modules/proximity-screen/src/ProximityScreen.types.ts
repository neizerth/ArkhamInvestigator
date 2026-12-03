export type ProximityChangeEvent = {
	near: boolean;
	/** Raw cm on Android; on iOS binary 0=near / 1=far (no hardware distance). */
	value?: number;
	/** Sensor maximumRange (Android) or 1 on iOS. */
	maxRange?: number;
	/** Whether PROXIMITY_SCREEN_OFF wake lock is held (Android). */
	wakeLockHeld?: boolean;
	/** Number of near/far transitions (+ initial) since activate. */
	eventCount?: number;
	/** iOS: UIDevice.isProximityMonitoringEnabled at sample time. */
	monitoringEnabled?: boolean;
	/** iOS: poll ticks while activated (notification fallback). */
	polls?: number;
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
