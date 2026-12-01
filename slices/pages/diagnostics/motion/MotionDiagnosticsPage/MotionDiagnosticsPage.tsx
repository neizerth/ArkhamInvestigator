import { seatHintFromAccel } from "@modules/core/device/entities/motion";
import { Text } from "@shared/ui";
// Barrel `expo-sensors` eagerly requireNativeModule('ExponentPedometer');
// that throws if the pedometer native module is missing from the binary.
import Accelerometer from "expo-sensors/build/Accelerometer";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import * as C from "./MotionDiagnosticsPage.components";
import { formatMotionStatus } from "./lib";

const SEAT_COUNTS = [2, 3, 4] as const;
const UPDATE_MS = 100;

type AccelSubscription = { remove: () => void };

export const MotionDiagnosticsPage = () => {
	const [listening, setListening] = useState(false);
	const [seatCount, setSeatCount] = useState<(typeof SEAT_COUNTS)[number]>(4);
	const [status, setStatus] = useState(
		"Lay the phone flat on the table, then tip toward a player. Seat sectors are for future OTA player-pick.",
	);
	const subRef = useRef<AccelSubscription | null>(null);
	const seatCountRef = useRef(seatCount);
	seatCountRef.current = seatCount;

	const stop = useCallback(() => {
		subRef.current?.remove();
		subRef.current = null;
		setListening(false);
	}, []);

	const start = async () => {
		if (Platform.OS === "web") {
			setStatus("Accelerometer is limited on web — use a device build.");
			return;
		}

		const available = await Accelerometer.isAvailableAsync();
		if (!available) {
			setStatus("Accelerometer not available on this device.");
			return;
		}

		const permission = await Accelerometer.requestPermissionsAsync();
		if (permission.status !== "granted") {
			setStatus("Motion permission denied.");
			return;
		}

		stop();
		Accelerometer.setUpdateInterval(UPDATE_MS);
		subRef.current = Accelerometer.addListener((sample) => {
			const hint = seatHintFromAccel(sample, seatCountRef.current);
			setStatus(formatMotionStatus(sample, hint));
		});
		setListening(true);
		setStatus("Listening… tip the phone toward a seat.");
	};

	useEffect(() => () => stop(), [stop]);

	return (
		<C.Page title="Motion">
			<C.Container>
				<C.Content>
					<C.Section title="Actions">
						<C.Row>
							<C.Button
								text={listening ? "Stop" : "Start"}
								icon="meter"
								onPress={listening ? stop : () => void start()}
							/>
						</C.Row>
						<C.Row>
							{SEAT_COUNTS.map((count) => (
								<C.Button
									key={count}
									text={`${count} seats`}
									icon="investigator"
									onPress={() => setSeatCount(count)}
									disabled={seatCount === count}
								/>
							))}
						</C.Row>
					</C.Section>
					<C.Section title="Status">
						<C.Status>
							<Text>{status}</Text>
						</C.Status>
					</C.Section>
				</C.Content>
			</C.Container>
		</C.Page>
	);
};
