import { createSagaTester, flush } from "@shared/lib/test/createSagaTester";
import type { ArkhamIcon } from "@shared/model";
import { setIconFontFamily, setIcons } from "../../../shared/lib/store";
import { loadCachedIcons } from "../loadCachedIcons";
import { loadCachedIconsSaga } from "../loadCachedIconsSaga";

const mockReadCachedIconAssets = jest.fn();
const mockLoadIconFont = jest.fn();
const mockCreateIconFontFamily = jest.fn();

jest.mock("@modules/core/icon/entities/lib", () => ({
	readCachedIconAssets: (...args: unknown[]) =>
		mockReadCachedIconAssets(...args),
	loadIconFont: (...args: unknown[]) => mockLoadIconFont(...args),
	createIconFontFamily: () => mockCreateIconFontFamily(),
}));

const icons = [{ icon: "sanity", code: 2 }] as ArkhamIcon[];

beforeEach(() => {
	jest.clearAllMocks();
	mockCreateIconFontFamily.mockReturnValue("ArkhamIcons_200");
	mockLoadIconFont.mockResolvedValue(undefined);
});

describe("loadCachedIconsSaga", () => {
	it("loads cached icons into the store", async () => {
		mockReadCachedIconAssets.mockResolvedValue({
			fontUri: "file:///doc/fonts/ArkhamIcons.ttf",
			icons,
		});

		const tester = createSagaTester();
		tester.run(loadCachedIconsSaga);

		tester.dispatch(loadCachedIcons());
		await flush(20);

		expect(mockLoadIconFont).toHaveBeenCalledWith({
			fontFamily: "ArkhamIcons_200",
			uri: "file:///doc/fonts/ArkhamIcons.ttf",
		});
		expect(tester.ofType(setIcons.type)).toEqual([setIcons(icons)]);
		expect(tester.ofType(setIconFontFamily.type)).toEqual([
			setIconFontFamily("ArkhamIcons_200"),
		]);
	});

	it("does nothing when there is no cache", async () => {
		mockReadCachedIconAssets.mockResolvedValue(null);

		const tester = createSagaTester();
		tester.run(loadCachedIconsSaga);

		tester.dispatch(loadCachedIcons());
		await flush(20);

		expect(mockLoadIconFont).not.toHaveBeenCalled();
		expect(tester.ofType(setIcons.type)).toEqual([]);
	});
});
