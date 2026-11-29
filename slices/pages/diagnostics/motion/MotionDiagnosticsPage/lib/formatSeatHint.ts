import type {
	AccelSample,
	SeatHint,
} from "@modules/core/device/entities/motion";

const fmt = (n: number, digits = 2) => n.toFixed(digits);

export const formatMotionStatus = (
	sample: AccelSample,
	hint: SeatHint,
): string => {
	const seat =
		hint.seatIndex === null
			? "flat (no seat)"
			: `seat ${hint.seatIndex + 1}/${hint.seatCount}`;

	return [
		`x=${fmt(sample.x)} y=${fmt(sample.y)} z=${fmt(sample.z)}`,
		`tip=${fmt(hint.magnitude)}g @ ${fmt(hint.angleDeg, 0)}°`,
		seat,
	].join("\n");
};
