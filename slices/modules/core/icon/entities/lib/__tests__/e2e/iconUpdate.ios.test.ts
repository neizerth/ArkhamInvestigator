/**
 * @jest-environment node
 *
 * iOS e2e-style coverage for runtime icon updates.
 * file:// font loads often fail on iOS — the HTTPS fallback must kick in.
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
		get: () => "ios",
	});
});

beforeEach(() => {
	loadAsyncMock.mockReset();
});

describe("icon update e2e (ios)", () => {
	it("recovers from a failed local font load via HTTPS fallback", async () => {
		expect(Platform.OS).toBe("ios");

		loadAsyncMock
			.mockRejectedValueOnce(new Error("NSURLErrorDomain unsupported URL"))
			.mockResolvedValueOnce(undefined);

		await loadFont({
			fontFamily: "ArkhamIcons_ios",
			uri: "file:///var/mobile/Containers/Data/Application/fonts/ArkhamIcons.ttf",
			fallbackUri: "https://example.com/fonts/icons.ttf",
		});

		expect(loadAsyncMock).toHaveBeenNthCalledWith(1, {
			ArkhamIcons_ios: {
				uri: "file:///var/mobile/Containers/Data/Application/fonts/ArkhamIcons.ttf",
			},
		});
		expect(loadAsyncMock).toHaveBeenNthCalledWith(2, {
			ArkhamIcons_ios: { uri: "https://example.com/fonts/icons.ttf" },
		});
	});
});
