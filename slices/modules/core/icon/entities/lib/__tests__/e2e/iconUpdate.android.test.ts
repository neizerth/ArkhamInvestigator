/**
 * @jest-environment node
 *
 * Android e2e-style coverage for runtime icon updates.
 * Local file:// fonts are expected to load without falling back to HTTPS.
 */
import { loadFont } from "@modules/core/assets/base/shared/lib";
import { loadAsync } from "expo-font";
import { Platform } from "react-native";

jest.mock("expo-font", () => ({
	loadAsync: jest.fn(),
}));

const loadAsyncMock = loadAsync as jest.MockedFunction<typeof loadAsync>;

beforeAll(() => {
	Object.defineProperty(Platform, "OS", {
		configurable: true,
		get: () => "android",
	});
});

beforeEach(() => {
	loadAsyncMock.mockReset();
});

describe("icon update e2e (android)", () => {
	it("loads the downloaded font from the local file uri", async () => {
		expect(Platform.OS).toBe("android");

		loadAsyncMock.mockResolvedValue(undefined);

		await loadFont({
			fontFamily: "ArkhamIcons_android",
			uri: "file:///data/user/0/com.arkhaminvestigator/files/fonts/ArkhamIcons.ttf",
			fallbackUri: "https://example.com/fonts/icons.ttf",
		});

		expect(loadAsyncMock).toHaveBeenCalledTimes(1);
		expect(loadAsyncMock).toHaveBeenCalledWith({
			ArkhamIcons_android: {
				uri: "file:///data/user/0/com.arkhaminvestigator/files/fonts/ArkhamIcons.ttf",
			},
		});
	});

	it("still falls back to HTTPS if the local load fails", async () => {
		loadAsyncMock
			.mockRejectedValueOnce(new Error("Unable to load font"))
			.mockResolvedValueOnce(undefined);

		await loadFont({
			fontFamily: "ArkhamIcons_android",
			uri: "file:///data/user/0/com.arkhaminvestigator/files/fonts/ArkhamIcons.ttf",
			fallbackUri: "https://example.com/fonts/icons.ttf",
		});

		expect(loadAsyncMock).toHaveBeenCalledTimes(2);
		expect(loadAsyncMock).toHaveBeenNthCalledWith(2, {
			ArkhamIcons_android: { uri: "https://example.com/fonts/icons.ttf" },
		});
	});
});
