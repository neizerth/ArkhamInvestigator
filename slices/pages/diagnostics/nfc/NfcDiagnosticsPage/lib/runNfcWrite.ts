import { Platform } from "react-native";
import NfcManager, { Ndef, NfcTech } from "react-native-nfc-manager";
import { formatNfcFailure } from "./nfcError";
import {
	cancelNfcSession,
	ensureNfcReady,
	withNfcTechnology,
} from "./nfcSession";

export type NfcWriteResult =
	| { ok: true; summary: string }
	| { ok: false; summary: string };

const DIAG_PAYLOAD = "ArkhamInvestigator:nfc-write-ok";

export async function runNfcWrite(): Promise<NfcWriteResult> {
	if (Platform.OS === "web") {
		return { ok: false, summary: "NFC write is not available on web" };
	}

	try {
		const notReady = await ensureNfcReady();
		if (notReady) {
			return { ok: false, summary: notReady };
		}

		const { tech, tag } = await withNfcTechnology(async () => {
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

			return { tech, tag: await NfcManager.getTag() };
		});

		const id = tag?.id ?? "unknown";

		return {
			ok: true,
			summary: `NFC write ok; tag id=${id}; tech=${tech}; payload="${DIAG_PAYLOAD}"`,
		};
	} catch (error) {
		return { ok: false, summary: formatNfcFailure("write", error) };
	} finally {
		await cancelNfcSession();
	}
}
