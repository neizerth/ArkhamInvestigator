import { PermissionsAndroid, Platform } from "react-native";

export type BlePermissionResult = { ok: true } | { ok: false; summary: string };

export async function requestBlePermissions(): Promise<BlePermissionResult> {
	if (Platform.OS !== "android") {
		return { ok: true };
	}

	const api = typeof Platform.Version === "number" ? Platform.Version : 0;

	try {
		if (api >= 31) {
			const result = await PermissionsAndroid.requestMultiple([
				PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
				PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
				PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
			]);

			const denied = Object.entries(result)
				.filter(([, status]) => status !== PermissionsAndroid.RESULTS.GRANTED)
				.map(([name]) => name);

			if (denied.length > 0) {
				return {
					ok: false,
					summary: `Bluetooth permission denied: ${denied.join(", ")}. Allow Nearby devices / Location for AI Dev.`,
				};
			}

			return { ok: true };
		}

		const status = await PermissionsAndroid.request(
			PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
			{
				title: "Bluetooth scan",
				message:
					"Location permission is required on this Android version to scan for BLE devices.",
				buttonPositive: "Allow",
				buttonNegative: "Deny",
			},
		);

		if (status !== PermissionsAndroid.RESULTS.GRANTED) {
			return {
				ok: false,
				summary:
					"Location permission denied. BLE scan needs it on this Android version.",
			};
		}

		return { ok: true };
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		return { ok: false, summary: `Permission request failed: ${message}` };
	}
}
