import { loadFont } from "@modules/core/assets/base/shared/lib";
import { remoteIconFontUri } from "@modules/core/icon/shared/config";
import { loadIconFont } from "../loadIconFont";

jest.mock("@modules/core/assets/base/shared/lib", () => ({
	loadFont: jest.fn(),
}));

jest.mock("@modules/core/icon/shared/config", () => ({
	remoteIconFontUri: "https://example.com/fonts/icons.ttf",
}));

const loadFontMock = loadFont as jest.MockedFunction<typeof loadFont>;

beforeEach(() => {
	loadFontMock.mockReset();
	loadFontMock.mockResolvedValue(undefined);
});

describe("loadIconFont", () => {
	it("loads with the remote font as fallback", async () => {
		await loadIconFont({
			fontFamily: "ArkhamIcons_42",
			uri: "file:///doc/fonts/ArkhamIcons.ttf",
		});

		expect(loadFontMock).toHaveBeenCalledWith({
			fontFamily: "ArkhamIcons_42",
			uri: "file:///doc/fonts/ArkhamIcons.ttf",
			fallbackUri: remoteIconFontUri,
		});
	});
});
