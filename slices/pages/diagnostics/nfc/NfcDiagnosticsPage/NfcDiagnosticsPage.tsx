import { Text } from "@shared/ui";
import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";
import * as C from "./NfcDiagnosticsPage.components";
import { cancelNfcSession, runNfcScan, runNfcWrite } from "./lib";

type Mode = "idle" | "scan" | "write";

export const NfcDiagnosticsPage = () => {
	const [mode, setMode] = useState<Mode>("idle");
	const [status, setStatus] = useState<string>(
		"Scan or write an NDEF tag. Keep the tag against the phone until done.",
	);
	const requestIdRef = useRef(0);
	const busy = mode !== "idle";

	useEffect(() => {
		return () => {
			requestIdRef.current += 1;
			// Fire cancel so an in-flight requestTechnology unblocks; nfcSession
			// waits out any overlapping invalidate before the next scan/write.
			void cancelNfcSession();
		};
	}, []);

	const scan = async () => {
		const requestId = ++requestIdRef.current;
		setMode("scan");
		setStatus(
			Platform.OS === "ios"
				? "Waiting for tag… (iOS sheet should open)"
				: "Waiting for tag… hold it to the back of the phone",
		);
		const result = await runNfcScan();
		if (requestId !== requestIdRef.current) {
			return;
		}
		setStatus(result.summary);
		setMode("idle");
	};

	const write = async () => {
		const requestId = ++requestIdRef.current;
		setMode("write");
		setStatus(
			Platform.OS === "ios"
				? "Ready to write… (iOS sheet should open)"
				: "Ready to write… hold a writable tag to the back of the phone",
		);
		const result = await runNfcWrite();
		if (requestId !== requestIdRef.current) {
			return;
		}
		setStatus(result.summary);
		setMode("idle");
	};

	const cancel = async () => {
		requestIdRef.current += 1;
		setStatus("Cancelled");
		setMode("idle");
		await cancelNfcSession();
	};

	return (
		<C.Page title="NFC">
			<C.Container>
				<C.Content>
					<C.Section title="Actions">
						<C.Row>
							<C.Button
								text="Scan tag"
								icon="qrcode"
								onPress={scan}
								disabled={busy}
							/>
						</C.Row>
						<C.Row>
							<C.Button
								text="Write test NDEF"
								icon="pencil"
								onPress={write}
								disabled={busy}
							/>
						</C.Row>
						{busy ? (
							<C.Row>
								<C.Button text="Cancel" icon="dismiss" onPress={cancel} />
							</C.Row>
						) : null}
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
