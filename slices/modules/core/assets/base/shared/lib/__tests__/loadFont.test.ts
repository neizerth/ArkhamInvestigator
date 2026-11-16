import { loadAsync } from "expo-font";
import { loadFont } from "../loadFont";

jest.mock("expo-font", () => ({
	loadAsync: jest.fn(),
}));

const loadAsyncMock = loadAsync as jest.MockedFunction<typeof loadAsync>;

beforeEach(() => {
	loadAsyncMock.mockReset();
});

describe("loadFont", () => {
	it("loads the font from the primary uri", async () => {
		loadAsyncMock.mockResolvedValue(undefined);

		await loadFont({
			fontFamily: "ArkhamIcons_1",
			uri: "file:///fonts/ArkhamIcons.ttf",
		});

		expect(loadAsyncMock).toHaveBeenCalledTimes(1);
		expect(loadAsyncMock).toHaveBeenCalledWith({
			ArkhamIcons_1: { uri: "file:///fonts/ArkhamIcons.ttf" },
		});
	});

	it("falls back to HTTPS when the local uri fails", async () => {
		loadAsyncMock
			.mockRejectedValueOnce(new Error("unsupported URL"))
			.mockResolvedValueOnce(undefined);

		await loadFont({
			fontFamily: "ArkhamIcons_1",
			uri: "file:///fonts/ArkhamIcons.ttf",
			fallbackUri: "https://example.com/fonts/icons.ttf",
		});

		expect(loadAsyncMock).toHaveBeenCalledTimes(2);
		expect(loadAsyncMock).toHaveBeenNthCalledWith(2, {
			ArkhamIcons_1: { uri: "https://example.com/fonts/icons.ttf" },
		});
	});

	it("rethrows when there is no fallback uri", async () => {
		loadAsyncMock.mockRejectedValue(new Error("unsupported URL"));

		await expect(
			loadFont({
				fontFamily: "ArkhamIcons_1",
				uri: "file:///fonts/ArkhamIcons.ttf",
			}),
		).rejects.toThrow("unsupported URL");
	});
});
