import { Platform } from "react-native";
import NfcManager, { NfcTech } from "react-native-nfc-manager";
import { formatNfcFailure } from "./nfcError";

export type NfcScanResult =
	| { ok: true; summary: string }
	| { ok: false; summary: string };

const ensureReady = async (): Promise<string | null> => {
	const supported = await NfcManager.isSupported();
	if (!supported) {
		return "NFC not supported on this device";
	}

	if (Platform.OS === "android") {
		const enabled = await NfcManager.isEnabled();
		if (!enabled) {
			return "NFC is turned off. Enable it in system settings.";
		}
	}

	await NfcManager.start();
	return null;
};

export async function runNfcScan(): Promise<NfcScanResult> {
	if (Platform.OS === "web") {
		return { ok: false, summary: "NFC is not available on web" };
	}

	try {
		try {
			await NfcManager.cancelTechnologyRequest();
		} catch {
			// no active session
		}

		const notReady = await ensureReady();
		if (notReady) {
			return { ok: false, summary: notReady };
		}

		await NfcManager.requestTechnology(NfcTech.Ndef, {
			alertMessage: "Hold an NFC tag near the phone to scan",
		});
		const tag = await NfcManager.getTag();
		const id = tag?.id ?? "unknown";
		const types = tag?.techTypes?.join(", ") ?? "n/a";
		const writable =
			typeof tag?.isWritable === "boolean"
				? `; writable=${tag.isWritable}`
				: "";

		return {
			ok: true,
			summary: `NFC tag id=${id}; techs=${types}${writable}`,
		};
	} catch (error) {
		return { ok: false, summary: formatNfcFailure("scan", error) };
	} finally {
		try {
			await NfcManager.cancelTechnologyRequest();
		} catch {
			// session may already be closed
		}
	}
}

export async function cancelNfcSession(): Promise<void> {
	try {
		await NfcManager.cancelTechnologyRequest();
	} catch {
		// ignore
	}
}
