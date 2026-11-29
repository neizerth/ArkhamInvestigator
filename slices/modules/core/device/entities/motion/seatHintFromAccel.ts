export type AccelSample = {
	x: number;
	y: number;
	z: number;
};

export type SeatHint = {
	/** Tip direction in device XY, degrees [0, 360). */
	angleDeg: number;
	/** Horizontal tip strength √(x²+y²) in g. Near 0 = flat on table. */
	magnitude: number;
	/** Absolute |z| — ~1 when flat face-up/down. */
	flatness: number;
	/**
	 * Seat index in `[0, seatCount)`, or `null` when tip is below dead zone
	 * (phone still flat).
	 */
	seatIndex: number | null;
	seatCount: number;
};

export type SeatHintOptions = {
	/** Min √(x²+y²) before a seat is chosen. Default 0.18g. */
	deadZone?: number;
	/** Rotate seat sectors (degrees). Default 0 — seat 0 toward +Y (phone top). */
	offsetDeg?: number;
};

/**
 * Map accelerometer gravity tilt to a seat around the table.
 * Phone flat on table: tip toward a player → non-zero x/y; that direction
 * is split into equal sectors for `seatCount` players.
 */
export const seatHintFromAccel = (
	sample: AccelSample,
	seatCount = 4,
	options: SeatHintOptions = {},
): SeatHint => {
	const { x, y, z } = sample;
	const deadZone = options.deadZone ?? 0.18;
	const offsetDeg = options.offsetDeg ?? 0;
	const count = Math.max(1, Math.floor(seatCount));

	const magnitude = Math.hypot(x, y);
	// atan2(x, y): 0° = tip toward phone top (+Y), clockwise with +X
	const rawDeg = (Math.atan2(x, y) * 180) / Math.PI;
	const angleDeg = (((rawDeg + offsetDeg) % 360) + 360) % 360;

	const sector = 360 / count;
	const seatIndex =
		magnitude < deadZone ? null : Math.floor(angleDeg / sector) % count;

	return {
		angleDeg,
		magnitude,
		flatness: Math.abs(z),
		seatIndex,
		seatCount: count,
	};
};
