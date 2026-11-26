import { Platform } from "react-native";
import NfcManager, { Ndef, NfcTech } from "react-native-nfc-manager";
import { formatNfcFailure } from "./nfcError";

export type NfcWriteResult =
	| { ok: true; summary: string }
	| { ok: false; summary: string };

const DIAG_PAYLOAD = "ArkhamInvestigator:nfc-write-ok";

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

export async function runNfcWrite(): Promise<NfcWriteResult> {
	if (Platform.OS === "web") {
		return { ok: false, summary: "NFC write is not available on web" };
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

		const tech = await NfcManager.requestTechnology(
			[NfcTech.Ndef, NfcTech.NdefFormatable],
			{
				alertMessage: "Hold a writable NFC tag near the phone",
			},
		);

		const bytes = Ndef.encodeMessage([Ndef.textRecord(DIAG_PAYLOAD)]);

		if (tech === NfcTech.NdefFormatable && Platform.OS === "android") {
			await NfcManager.ndefFormatableHandlerAndroid.formatNdef(bytes);
		} else {
			await NfcManager.ndefHandler.writeNdefMessage(bytes);
		}

		const tag = await NfcManager.getTag();
		const id = tag?.id ?? "unknown";

		return {
			ok: true,
			summary: `NFC write ok; tag id=${id}; payload="${DIAG_PAYLOAD}"`,
		};
	} catch (error) {
		return { ok: false, summary: formatNfcFailure("write", error) };
	} finally {
		try {
			await NfcManager.cancelTechnologyRequest();
		} catch {
			// session may already be closed
		}
	}
}
