import { StoreIcons } from "@modules/core/icon/shared/lib";
import type { ArkhamIcon } from "@shared/model";
import * as FileSystem from "expo-file-system/legacy";
import { readCachedIconAssets } from "../readCachedIconAssets";

jest.mock("expo-file-system/legacy", () => ({
	getInfoAsync: jest.fn(),
}));

jest.mock("@modules/core/icon/shared/config", () => ({
	getIconFontPaths: () => ({
		dir: "file:///doc/fonts/",
		font: "file:///doc/fonts/ArkhamIcons.ttf",
	}),
}));

jest.mock("@modules/core/icon/shared/lib", () => ({
	StoreIcons: {
		save: jest.fn(),
		load: jest.fn(),
		exists: jest.fn(),
	},
}));

const getInfoAsync = FileSystem.getInfoAsync as jest.Mock;
const load = StoreIcons.load as jest.Mock;

const icons = [{ icon: "sanity", code: 2 }] as ArkhamIcon[];

beforeEach(() => {
	jest.clearAllMocks();
});

describe("readCachedIconAssets", () => {
	it("returns cached font and icons when both exist", async () => {
		getInfoAsync.mockResolvedValue({ exists: true });
		load.mockResolvedValue(icons);

		await expect(readCachedIconAssets()).resolves.toEqual({
			fontUri: "file:///doc/fonts/ArkhamIcons.ttf",
			icons,
		});
	});

	it("returns null when the font file is missing", async () => {
		getInfoAsync.mockResolvedValue({ exists: false });
		load.mockResolvedValue(icons);

		await expect(readCachedIconAssets()).resolves.toBeNull();
	});

	it("returns null when icons are missing from storage", async () => {
		getInfoAsync.mockResolvedValue({ exists: true });
		load.mockResolvedValue(undefined);

		await expect(readCachedIconAssets()).resolves.toBeNull();
	});
});
