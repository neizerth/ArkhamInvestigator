import { setFontsLoaded } from "@modules/core/assets/base/shared/lib";
import { createSagaTester } from "@shared/lib/test/createSagaTester";
import { preloadFonts } from "../preloadFonts";
import { preloadFontsSaga } from "../preloadFontsSaga";

jest.mock("@shared/lib", () => ({
	...require("@shared/lib/test/mocks").sharedLibMock(),
	seconds: (n: number) => n * 1000,
}));
const mockPreloadFontMap = jest.fn();
jest.mock("../preloadFontMap", () => ({
	preloadFontMap: () => mockPreloadFontMap(),
}));

beforeEach(() => {
	jest.useFakeTimers();
	mockPreloadFontMap.mockReset();
});

afterEach(() => {
	jest.useRealTimers();
});

describe("preloadFonts", () => {
	it("sets fontsLoaded once the font map resolves normally", async () => {
		mockPreloadFontMap.mockResolvedValue(undefined);
		const tester = createSagaTester();

		tester.run(preloadFontsSaga);
		tester.dispatch(preloadFonts());
		await jest.advanceTimersByTimeAsync(0);

		expect(tester.ofType(setFontsLoaded.type)).toHaveLength(1);
	});
});
