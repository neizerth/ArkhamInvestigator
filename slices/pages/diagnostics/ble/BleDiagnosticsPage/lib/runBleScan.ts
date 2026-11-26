import { Platform } from "react-native";
import { BleManager, type Device, State } from "react-native-ble-plx";
import { requestBlePermissions } from "./requestBlePermissions";

export type BleScanResult =
	| { ok: true; summary: string }
	| { ok: false; summary: string };

const SCAN_MS = 5000;

export async function runBleScan(): Promise<BleScanResult> {
	if (Platform.OS === "web") {
		return { ok: false, summary: "BLE is not available on web" };
	}

	const perms = await requestBlePermissions();
	if (!perms.ok) {
		return perms;
	}

	const manager = new BleManager();

	try {
		const state = await waitForPoweredOn(manager);
		if (state === State.Unauthorized) {
			return {
				ok: false,
				summary:
					"Bluetooth unauthorized. Open system Settings and allow Bluetooth for AI Dev.",
			};
		}
		if (state !== State.PoweredOn) {
			return {
				ok: false,
				summary: `Bluetooth state: ${state}. Turn Bluetooth on and retry.`,
			};
		}

		const found = new Map<string, Device>();

		await new Promise<void>((resolve, reject) => {
			const timer = setTimeout(() => {
				manager.stopDeviceScan();
				resolve();
			}, SCAN_MS);

			manager.startDeviceScan(
				null,
				{ allowDuplicates: false },
				(error, device) => {
					if (error) {
						clearTimeout(timer);
						manager.stopDeviceScan();
						reject(error);
						return;
					}
					if (device?.id) {
						found.set(device.id, device);
					}
				},
			);
		});

		const names = [...found.values()]
			.map((d) => d.name || d.localName || d.id)
			.slice(0, 12);

		return {
			ok: true,
			summary:
				found.size === 0
					? `BLE scan OK — 0 devices in ${SCAN_MS / 1000}s`
					: `BLE scan OK — ${found.size} device(s):\n${names.join("\n")}`,
		};
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		return { ok: false, summary: `BLE scan failed: ${message}` };
	} finally {
		manager.destroy();
	}
}

function waitForPoweredOn(manager: BleManager): Promise<State> {
	return new Promise((resolve) => {
		const sub = manager.onStateChange((state) => {
			if (
				state === State.PoweredOn ||
				state === State.Unauthorized ||
				state === State.PoweredOff ||
				state === State.Unsupported
			) {
				sub.remove();
				resolve(state);
			}
		}, true);
	});
}
