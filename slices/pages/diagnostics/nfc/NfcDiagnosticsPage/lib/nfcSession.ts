import { Platform } from "react-native";
import NfcManager, { NfcEvents } from "react-native-nfc-manager";

const SESSION_SETTLE_MS = 800;

const messageOf = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	if (typeof error === "string") {
		return error;
	}
	if (error && typeof error === "object" && "message" in error) {
		const value = (error as { message?: unknown }).message;
		return typeof value === "string" ? value : String(error);
	}
	return String(error);
};

export const isNfcDuplicatedRegistration = (error: unknown): boolean =>
	messageOf(error).toLowerCase().includes("duplicated registration");

const isNoSession = (error: unknown): boolean => {
	const value = messageOf(error).toLowerCase();
	return (
		value.includes("not even registered") ||
		value.includes("no session") ||
		value.length === 0
	);
};

const waitForSessionClosed = (timeoutMs = SESSION_SETTLE_MS): Promise<void> =>
	new Promise((resolve) => {
		let settled = false;
		const finish = () => {
			if (settled) {
				return;
			}
			settled = true;
			clearTimeout(timer);
			NfcManager.setEventListener(NfcEvents.SessionClosed, null);
			resolve();
		};

		const timer = setTimeout(finish, timeoutMs);
		NfcManager.setEventListener(NfcEvents.SessionClosed, finish);
	});

/** Invalidate any active tech session and wait until iOS clears it. */
export async function cancelNfcSession(): Promise<void> {
	if (Platform.OS === "web") {
		return;
	}

	try {
		await NfcManager.cancelTechnologyRequest({ throwOnError: true });
	} catch (error) {
		if (isNfcDuplicatedRegistration(error)) {
			// Another invalidate is already in flight — wait for SessionClosed.
			if (Platform.OS === "ios") {
				await waitForSessionClosed();
			}
			return;
		}
		if (isNoSession(error)) {
			return;
		}
	}
}

export async function ensureNfcReady(): Promise<string | null> {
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
}

/**
 * Cancel leftover sessions, then run `request`. Retries once if iOS still
 * reports "Duplicated registration".
 */
export async function withNfcTechnology<T>(
	request: () => Promise<T>,
): Promise<T> {
	await cancelNfcSession();

	try {
		return await request();
	} catch (error) {
		if (!isNfcDuplicatedRegistration(error)) {
			throw error;
		}

		await cancelNfcSession();
		if (Platform.OS === "ios") {
			await waitForSessionClosed();
		}
		return await request();
	}
}
