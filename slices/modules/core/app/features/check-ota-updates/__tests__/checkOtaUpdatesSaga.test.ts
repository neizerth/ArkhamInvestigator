jest.mock("react-native-reanimated", () => ({
	configureReanimatedLogger: jest.fn(),
	ReanimatedLogLevel: { warn: "warn" },
}));

import { appUpdatesCheckFailed } from "@modules/core/app/entities/checkAppUpdates";
import assets, {
	setExternalImagesLoadSettled,
} from "@modules/core/assets/base/shared/lib/store/assets";
import { sendNotification } from "@modules/core/notifications/shared/lib";
import theme from "@modules/core/theme/shared/lib/store/theme";
import { combineReducers } from "@reduxjs/toolkit";
import { createSagaTester, flush } from "@shared/lib/test/createSagaTester";
import { setOtaDownloading } from "../../../entities/otaHost";
import { checkOtaUpdates } from "../checkOtaUpdates";
import { checkOtaUpdatesSaga } from "../checkOtaUpdatesSaga";

const mockCheckForUpdateAsync = jest.fn();
const mockFetchUpdateAsync = jest.fn();
const mockReloadAsync = jest.fn();

jest.mock("expo-updates", () => ({
	isEnabled: true,
	checkForUpdateAsync: (...args: unknown[]) => mockCheckForUpdateAsync(...args),
	fetchUpdateAsync: (...args: unknown[]) => mockFetchUpdateAsync(...args),
	reloadAsync: (...args: unknown[]) => mockReloadAsync(...args),
	setUpdateURLAndRequestHeadersOverride: jest.fn(),
}));

jest.mock("../../../entities/otaHost/lib/applyOtaOverride", () => ({
	canUseOtaUpdates: () => true,
}));

const reducer = combineReducers({ assets, theme });

const setup = (artworkUrl: string | null = null) => {
	const initial = reducer(undefined, { type: "@@init" });
	return createSagaTester({
		reducer,
		state: {
			...initial,
			theme: { ...initial.theme, artworkUrl },
		},
	});
};

beforeEach(() => {
	jest.clearAllMocks();
});

describe("checkOtaUpdatesSaga", () => {
	it("fetches and reloads when an update is available", async () => {
		mockCheckForUpdateAsync.mockResolvedValue({
			isAvailable: true,
			isRollBackToEmbedded: false,
			manifest: {},
		});
		mockFetchUpdateAsync.mockResolvedValue({
			isNew: true,
			isRollBackToEmbedded: false,
			manifest: {},
		});
		mockReloadAsync.mockResolvedValue(undefined);

		const tester = setup();
		tester.run(checkOtaUpdatesSaga);

		tester.dispatch(checkOtaUpdates({ notify: false }));
		await flush(30);

		expect(mockCheckForUpdateAsync).toHaveBeenCalled();
		expect(mockFetchUpdateAsync).toHaveBeenCalled();
		expect(mockReloadAsync).toHaveBeenCalledWith({
			reloadScreenOptions: expect.objectContaining({
				backgroundColor: "#000",
			}),
		});
		expect(tester.ofType(setOtaDownloading.type)).toEqual([
			setOtaDownloading(true),
			setOtaDownloading(false),
		]);
	});

	it("notifies when up to date and notify=true", async () => {
		mockCheckForUpdateAsync.mockResolvedValue({
			isAvailable: false,
			isRollBackToEmbedded: false,
		});

		const tester = setup();
		tester.run(checkOtaUpdatesSaga);

		tester.dispatch(checkOtaUpdates({ notify: true }));
		await flush(20);

		expect(mockFetchUpdateAsync).not.toHaveBeenCalled();
		expect(tester.ofType(sendNotification.type)).toEqual([
			sendNotification({
				type: "info",
				message: "ota.upToDate",
			}),
		]);
	});

	it("fetches only after artwork loading settles", async () => {
		mockCheckForUpdateAsync.mockResolvedValue({
			isAvailable: true,
			isRollBackToEmbedded: false,
			manifest: {},
		});
		mockFetchUpdateAsync.mockResolvedValue({
			isNew: true,
			isRollBackToEmbedded: false,
			manifest: {},
		});
		mockReloadAsync.mockResolvedValue(undefined);

		const tester = setup("https://assets.example/images");
		tester.run(checkOtaUpdatesSaga);

		tester.dispatch(checkOtaUpdates({ notify: false }));
		await flush(20);

		expect(mockFetchUpdateAsync).not.toHaveBeenCalled();

		tester.dispatch(setExternalImagesLoadSettled(true));
		await flush(30);

		expect(mockFetchUpdateAsync).toHaveBeenCalled();
	});

	it("fetches when the artwork update check fails", async () => {
		mockCheckForUpdateAsync.mockResolvedValue({
			isAvailable: false,
			isRollBackToEmbedded: false,
		});

		const tester = setup("https://assets.example/images");
		tester.run(checkOtaUpdatesSaga);

		tester.dispatch(checkOtaUpdates({ notify: false }));
		await flush(10);

		expect(mockCheckForUpdateAsync).not.toHaveBeenCalled();

		tester.dispatch(appUpdatesCheckFailed(new Error("offline")));
		await flush(20);

		expect(mockCheckForUpdateAsync).toHaveBeenCalled();
		expect(mockFetchUpdateAsync).not.toHaveBeenCalled();
	});
});
