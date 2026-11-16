jest.mock("@react-native-async-storage/async-storage", () =>
	require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

jest.mock("react-native-tcp-socket", () => ({
	createServer: jest.fn(),
	createConnection: jest.fn(),
	Server: jest.fn(),
	Socket: jest.fn(),
}));

jest.mock("@modules/core/log/shared/config", () => {
	const createLogger = () => ({
		debug: jest.fn(),
		info: jest.fn(),
		warn: jest.fn(),
		error: jest.fn(),
		extend: () => createLogger(),
	});
	const Log = createLogger();
	return { LOG_TCP: false, Log, log: Log, tcpLog: createLogger() };
});

{
	const { Platform } = require("react-native");
	if (Platform.Version === undefined) {
		Object.defineProperty(Platform, "Version", {
			get: () => (Platform.OS === "ios" ? "18.0" : 35),
			configurable: true,
		});
	}
}
