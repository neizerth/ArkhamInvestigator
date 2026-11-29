import { ProximityScreen } from "@expo-modules/proximity-screen";
import type { ProximitySensorInfo } from "@expo-modules/proximity-screen";
import { setKeepAwake } from "@modules/core/device/entities/keep-awake";
import { selectKeepAwake } from "@modules/core/device/shared/lib";
import { useAppDispatch, useAppSelector } from "@shared/lib";
import { Text } from "@shared/ui";
import * as KeepAwake from "expo-keep-awake";
import { useEffect, useRef, useState } from "react";
import { Modal, Platform, Pressable, StyleSheet, View } from "react-native";
import * as C from "./ProximityDiagnosticsPage.components";

type ProximitySubscription = { remove: () => void };

const formatInfo = (info: ProximitySensorInfo) => {
	if (!info.available) return "sensor=none";
	return [
		info.name,
		info.vendor,
		typeof info.maxRange === "number" ? `max=${info.maxRange}` : null,
		info.wakeup ? "wakeup" : "no-wakeup",
		info.wakeLockSupported ? "wl=yes" : "wl=no",
	]
		.filter(Boolean)
		.join(" · ");
};

export const ProximityDiagnosticsPage = () => {
	const dispatch = useAppDispatch();
	const keepAwakeEnabled = useAppSelector(selectKeepAwake);
	const keepAwakeBeforeRef = useRef(keepAwakeEnabled);
	const [active, setActive] = useState(false);
	const [forceBlank, setForceBlank] = useState(false);
	const [nearBlank, setNearBlank] = useState(false);
	const [status, setStatus] = useState(
		"Start listening, then cover the earpiece. HyperOS often blocks OS screen-off — we blank via overlay/Modal. Use Force blank to verify overlay.",
	);
	const subRef = useRef<ProximitySubscription | null>(null);
	const dispatchRef = useRef(dispatch);
	dispatchRef.current = dispatch;
	const keepAwakeBeforeDispatchRef = useRef(keepAwakeBeforeRef);
	keepAwakeBeforeDispatchRef.current = keepAwakeBeforeRef;

	const blankVisible = forceBlank || nearBlank;

	const stopNative = () => {
		subRef.current?.remove();
		subRef.current = null;
		void ProximityScreen.deactivate().catch(() => {
			// ignore
		});
		setNearBlank(false);
		setActive(false);
	};

	const restoreKeepAwake = () => {
		dispatchRef.current(
			setKeepAwake(keepAwakeBeforeDispatchRef.current.current),
		);
	};

	const stop = () => {
		stopNative();
		restoreKeepAwake();
	};

	const toggleForceBlank = async () => {
		const next = !forceBlank;
		setForceBlank(next);
		if (Platform.OS === "android") {
			try {
				await ProximityScreen.setBlanked(next);
			} catch {
				// Modal still covers
			}
		}
		setStatus(
			next
				? "Force blank ON — screen should be black. Tap to dismiss or Force blank again."
				: "Force blank OFF.",
		);
	};

	const start = async () => {
		if (Platform.OS === "web") {
			setStatus("Proximity screen-off is not available on web.");
			return;
		}

		const info = await ProximityScreen.getSensorInfoAsync().catch(
			() => ({ available: false }) as ProximitySensorInfo,
		);
		if (!info.available) {
			setStatus("Proximity sensor not available on this device.");
			return;
		}

		stopNative();
		keepAwakeBeforeRef.current = keepAwakeEnabled;
		dispatch(setKeepAwake(false));
		try {
			await KeepAwake.deactivateKeepAwake();
		} catch {
			// ignore
		}

		subRef.current = ProximityScreen.addListener(
			"onProximityChange",
			({ near, value, maxRange, wakeLockHeld, eventCount }) => {
				setNearBlank(near);
				const raw =
					typeof value === "number"
						? ` value=${value.toFixed(2)}${
								typeof maxRange === "number" ? `/${maxRange.toFixed(2)}` : ""
							}`
						: " value=?";
				const lock =
					typeof wakeLockHeld === "boolean"
						? ` lock=${wakeLockHeld ? "held" : "no"}`
						: "";
				const n = typeof eventCount === "number" ? ` events=${eventCount}` : "";
				setStatus(
					near ? `NEAR — blanking.${raw}${lock}${n}` : `FAR.${raw}${lock}${n}`,
				);
			},
		);

		await ProximityScreen.activate();
		setActive(true);
		setStatus(
			`Listening. ${formatInfo(info)}. Cover earpiece — value should drop, near→true.`,
		);
	};

	useEffect(() => {
		return () => {
			subRef.current?.remove();
			subRef.current = null;
			void ProximityScreen.deactivate().catch(() => {
				// ignore
			});
			void ProximityScreen.setBlanked(false).catch(() => {
				// ignore
			});
			dispatchRef.current(
				setKeepAwake(keepAwakeBeforeDispatchRef.current.current),
			);
		};
	}, []);

	return (
		<>
			<C.Page title="Proximity">
				<C.Container>
					<C.Content>
						<C.Section title="Actions">
							<C.Row>
								<C.Button
									text={active ? "Stop" : "Start"}
									icon="meter"
									onPress={active ? stop : () => void start()}
								/>
								<C.Button
									text={forceBlank ? "Unblank" : "Force blank"}
									icon="image"
									onPress={() => void toggleForceBlank()}
								/>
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

			{/* HyperOS-safe blank: JS Modal on top of everything when near / force */}
			<Modal
				visible={blankVisible}
				animationType="none"
				transparent={false}
				statusBarTranslucent
				onRequestClose={() => {
					setForceBlank(false);
					void ProximityScreen.setBlanked(false).catch(() => {
						// ignore
					});
				}}
			>
				<Pressable
					style={styles.blank}
					onPress={() => {
						if (forceBlank) {
							setForceBlank(false);
							void ProximityScreen.setBlanked(false).catch(() => {
								// ignore
							});
						}
					}}
				>
					<View style={styles.blank} />
				</Pressable>
			</Modal>
		</>
	);
};

const styles = StyleSheet.create({
	blank: {
		flex: 1,
		backgroundColor: "#000",
	},
});
