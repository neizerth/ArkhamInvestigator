import { Text } from "@shared/ui";
import { useState } from "react";
import { Linking, Platform } from "react-native";
import * as C from "./BleDiagnosticsPage.components";
import { runBleScan } from "./lib";

export const BleDiagnosticsPage = () => {
	const [busy, setBusy] = useState(false);
	const [status, setStatus] = useState(
		"Scan for nearby BLE devices (e.g. remote NFC managers). Android 12+ asks for Nearby devices. Android 11 and older also asks for location.",
	);

	const scan = async () => {
		setBusy(true);
		setStatus("Requesting permissions and scanning…");
		const result = await runBleScan();
		setStatus(result.summary);
		setBusy(false);
	};

	const openSettings = () => {
		void Linking.openSettings();
	};

	return (
		<C.Page title="BLE">
			<C.Container>
				<C.Content>
					<C.Section title="Actions">
						<C.Row>
							<C.Button
								text="Scan devices"
								icon="bluetooth"
								onPress={scan}
								disabled={busy}
							/>
						</C.Row>
						{Platform.OS !== "web" ? (
							<C.Row>
								<C.Button
									text="Open app settings"
									icon="link"
									onPress={openSettings}
									disabled={busy}
								/>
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
