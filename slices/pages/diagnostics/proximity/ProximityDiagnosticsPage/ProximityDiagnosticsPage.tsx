import { ProximityScreen } from "@expo-modules/proximity-screen";
import type { ProximitySensorInfo } from "@expo-modules/proximity-screen";
import { setKeepAwake } from "@modules/core/device/entities/keep-awake";
import { selectKeepAwake } from "@modules/core/device/shared/lib";
import { useAppDispatch, useAppSelector } from "@shared/lib";
import { Text } from "@shared/ui";
import * as KeepAwake from "expo-keep-awake";
import { useEffect, useRef, useState } from "react";
import { AppState, Platform } from "react-native";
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

/**
 * Blanking is native-only (WindowManager overlay + brightness).
 * Do not use RN Modal here — on HyperOS it crashes a11y with
 * "parameter must be a descendant of this view" on Back / wake.
 */
export const ProximityDiagnosticsPage = () => {
	const dispatch = useAppDispatch();
	const keepAwakeEnabled = useAppSelector(selectKeepAwake);
	const keepAwakeBeforeRef = useRef(keepAwakeEnabled);
	const [active, setActive] = useState(false);
	const [forceBlank, setForceBlank] = useState(false);
	const [status, setStatus] = useState(
		"Start listening, then cover the earpiece. Blanking is native-only (no RN Modal). Use Force blank to verify overlay.",
	);
	const subRef = useRef<ProximitySubscription | null>(null);
	const activeRef = useRef(false);
	const forceBlankRef = useRef(false);
	const dispatchRef = useRef(dispatch);
	dispatchRef.current = dispatch;
	const keepAwakeBeforeDispatchRef = useRef(keepAwakeBeforeRef);
	keepAwakeBeforeDispatchRef.current = keepAwakeBeforeRef;
	activeRef.current = active;
	forceBlankRef.current = forceBlank;

	const stopNative = () => {
		subRef.current?.remove();
		subRef.current = null;
		void ProximityScreen.deactivate().catch(() => {
			// ignore
		});
		setActive(false);
	};

	const restoreKeepAwake = () => {
		dispatchRef.current(
			setKeepAwake(keepAwakeBeforeDispatchRef.current.current),
		);
	};

	const clearNativeBlank = () => {
		setForceBlank(false);
		void ProximityScreen.setBlanked(false).catch(() => {
			// ignore
		});
	};

	const stop = () => {
		stopNative();
		clearNativeBlank();
		restoreKeepAwake();
		setStatus("Stopped.");
	};

	const toggleForceBlank = async () => {
		const next = !forceBlank;
		setForceBlank(next);
		if (Platform.OS !== "web") {
			try {
				await ProximityScreen.setBlanked(next);
			} catch {
				setStatus("Native setBlanked failed.");
				return;
			}
		}
		setStatus(
			next
				? "Force blank ON — native overlay. Tap Force blank / Unblank to dismiss."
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
			({
				near,
				value,
				maxRange,
				wakeLockHeld,
				eventCount,
				monitoringEnabled,
				polls,
			}) => {
				// Native auto-blanks on near; keep force-blank if user toggled it.
				if (!near && !forceBlankRef.current) {
					void ProximityScreen.setBlanked(false).catch(() => {
						// ignore
					});
				} else if (near && Platform.OS === "android") {
					void ProximityScreen.setBlanked(true).catch(() => {
						// ignore
					});
				}
				const raw =
					typeof value === "number"
						? ` value=${value.toFixed(2)}${
								typeof maxRange === "number" ? `/${maxRange.toFixed(2)}` : ""
							}`
						: Platform.OS === "ios"
							? " value=n/a (iOS bool-only)"
							: " value=?";
				const lock =
					typeof wakeLockHeld === "boolean"
						? ` lock=${wakeLockHeld ? "held" : "no"}`
						: "";
				const n = typeof eventCount === "number" ? ` events=${eventCount}` : "";
				const mon =
					typeof monitoringEnabled === "boolean"
						? ` mon=${monitoringEnabled ? "on" : "OFF"}`
						: "";
				const p = typeof polls === "number" ? ` polls=${polls}` : "";
				const stuck =
					!near &&
					typeof polls === "number" &&
					polls >= 20 &&
					(eventCount ?? 1) <= 1
						? " — sensor stuck FAR (try Phone app to ear / unplug USB)"
						: "";
				setStatus(
					near
						? `NEAR — blanking.${raw}${lock}${n}${mon}${p}`
						: `FAR.${raw}${lock}${n}${mon}${p}${stuck}`,
				);
			},
		);

		await ProximityScreen.activate();
		setActive(true);
		setStatus(
			Platform.OS === "ios"
				? `Listening. ${formatInfo(info)}. Cover the top earpiece grill (not the screen) — near→true, screen blanks.`
				: `Listening. ${formatInfo(info)}. Cover earpiece — value should drop, near→true.`,
		);
	};

	useEffect(() => {
		const sub = AppState.addEventListener("change", (state) => {
			if (state !== "active") return;
			if (!activeRef.current || Platform.OS === "web") return;
			let near = false;
			try {
				near = ProximityScreen.getProximityState();
			} catch {
				near = false;
			}
			if (!near && !forceBlankRef.current) {
				void ProximityScreen.setBlanked(false).catch(() => {
					// ignore
				});
				setStatus("FAR (resynced after wake).");
			}
		});
		return () => sub.remove();
	}, []);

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
	);
};
