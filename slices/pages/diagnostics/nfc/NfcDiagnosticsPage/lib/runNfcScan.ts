import { Platform } from "react-native";
import NfcManager, { NfcTech } from "react-native-nfc-manager";
import { formatNfcFailure } from "./nfcError";
import {
	cancelNfcSession,
	ensureNfcReady,
	withNfcTechnology,
} from "./nfcSession";

export type NfcScanResult =
	| { ok: true; summary: string }
	| { ok: false; summary: string };

export async function runNfcScan(): Promise<NfcScanResult> {
	if (Platform.OS === "web") {
		return { ok: false, summary: "NFC is not available on web" };
	}

	try {
		const notReady = await ensureNfcReady();
		if (notReady) {
			return { ok: false, summary: notReady };
		}

		const tag = await withNfcTechnology(async () => {
			await NfcManager.requestTechnology(NfcTech.Ndef, {
				alertMessage: "Hold an NFC tag near the phone to scan",
			});
			return NfcManager.getTag();
		});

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
		await cancelNfcSession();
	}
}
