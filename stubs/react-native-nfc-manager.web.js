/**
 * Web stub for react-native-nfc-manager.
 * The real package throws at import time when the native module is missing.
 * Wired up via metro.config.js (platform === "web" only).
 */

const noop = () => {};
const resolveVoid = () => Promise.resolve();
const resolveNull = () => Promise.resolve(null);
const resolveFalse = () => Promise.resolve(false);

const NfcTech = {
	Ndef: "Ndef",
	NfcA: "NfcA",
	NfcB: "NfcB",
	NfcF: "NfcF",
	NfcV: "NfcV",
	IsoDep: "IsoDep",
	MifareClassic: "MifareClassic",
	MifareUltralight: "MifareUltralight",
	MifareIOS: "MifareIOS",
	Iso15693IOS: "Iso15693IOS",
	FelicaIOS: "FelicaIOS",
	NdefFormatable: "NdefFormatable",
};

const NfcEvents = {
	DiscoverTag: "DiscoverTag",
	DiscoverBackgroundTag: "DiscoverBackgroundTag",
	SessionClosed: "SessionClosed",
	StateChanged: "StateChanged",
};

const unavailable = () =>
	Promise.reject(new Error("NFC is not available on web"));

const Ndef = {
	encodeMessage: () => [],
	decodeMessage: () => [],
	textRecord: () => ({}),
	uriRecord: () => ({}),
	text: { decodePayload: () => "" },
	uri: { decodePayload: () => "" },
};

const NfcManager = {
	start: resolveVoid,
	isSupported: resolveFalse,
	isEnabled: resolveFalse,
	setEventListener: noop,
	registerTagEvent: unavailable,
	unregisterTagEvent: resolveVoid,
	requestTechnology: unavailable,
	cancelTechnologyRequest: resolveVoid,
	getTag: resolveNull,
	ndefHandler: {
		writeNdefMessage: unavailable,
		getNdefMessage: resolveNull,
	},
	ndefFormatableHandlerAndroid: {
		formatNdef: unavailable,
	},
};

export { Ndef, NfcEvents, NfcTech };
export default NfcManager;
