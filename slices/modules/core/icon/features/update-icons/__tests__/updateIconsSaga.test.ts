import { createSagaTester, flush } from "@shared/lib/test/createSagaTester";
import type { ArkhamIcon } from "@shared/model";
import { setIconFontFamily, setIcons } from "../../../shared/lib/store";
import { updateIcons } from "../updateIcons";
import { updateIconsSaga } from "../updateIconsSaga";

const mockDownloadIconAssets = jest.fn();
const mockLoadIconFont = jest.fn();
const mockCreateIconFontFamily = jest.fn();

jest.mock("@modules/core/icon/entities/lib", () => ({
	downloadIconAssets: (...args: unknown[]) => mockDownloadIconAssets(...args),
	loadIconFont: (...args: unknown[]) => mockLoadIconFont(...args),
	createIconFontFamily: () => mockCreateIconFontFamily(),
}));

const icons = [{ icon: "health", code: 1 }] as ArkhamIcon[];

beforeEach(() => {
	jest.clearAllMocks();
	mockCreateIconFontFamily.mockReturnValue("ArkhamIcons_100");
	mockLoadIconFont.mockResolvedValue(undefined);
});

describe("updateIconsSaga", () => {
	it("downloads icons, loads the font, and updates the store", async () => {
		mockDownloadIconAssets.mockResolvedValue({
			fontUri: "file:///doc/fonts/ArkhamIcons.ttf",
			icons,
		});

		const tester = createSagaTester();
		tester.run(updateIconsSaga);

		tester.dispatch(updateIcons());
		await flush(20);

		expect(mockDownloadIconAssets).toHaveBeenCalled();
		expect(mockLoadIconFont).toHaveBeenCalledWith({
			fontFamily: "ArkhamIcons_100",
			uri: "file:///doc/fonts/ArkhamIcons.ttf",
		});
		expect(tester.ofType(setIcons.type)).toEqual([setIcons(icons)]);
		expect(tester.ofType(setIconFontFamily.type)).toEqual([
			setIconFontFamily("ArkhamIcons_100"),
		]);
	});

	it("swallows download errors without updating the store", async () => {
		mockDownloadIconAssets.mockRejectedValue(new Error("network"));

		const tester = createSagaTester();
		tester.run(updateIconsSaga);

		tester.dispatch(updateIcons());
		await flush(20);

		expect(tester.ofType(setIcons.type)).toEqual([]);
		expect(tester.ofType(setIconFontFamily.type)).toEqual([]);
	});
});
