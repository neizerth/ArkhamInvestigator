import { StoreIcons } from "@modules/core/icon/shared/lib";
import type { ArkhamIcon } from "@shared/model";
import * as FileSystem from "expo-file-system/legacy";
import { downloadIconAssets } from "../downloadIconAssets";

jest.mock("expo-file-system/legacy", () => ({
	documentDirectory: "file:///doc/",
	makeDirectoryAsync: jest.fn(),
	downloadAsync: jest.fn(),
}));

jest.mock("@modules/core/icon/shared/config", () => ({
	getIconFontPaths: () => ({
		dir: "file:///doc/fonts/",
		font: "file:///doc/fonts/ArkhamIcons.ttf",
	}),
	remoteIconFontUri: () => "https://example.com/fonts/icons.ttf",
	remoteIconJsonUri: () => "https://example.com/icons.json",
}));

jest.mock("@modules/core/icon/shared/lib", () => ({
	StoreIcons: {
		save: jest.fn(),
		load: jest.fn(),
		exists: jest.fn(),
	},
}));

const makeDirectoryAsync = FileSystem.makeDirectoryAsync as jest.Mock;
const downloadAsync = FileSystem.downloadAsync as jest.Mock;
const save = StoreIcons.save as jest.Mock;

const icons = [{ icon: "health", code: 1 }] as ArkhamIcon[];

beforeEach(() => {
	jest.clearAllMocks();
	global.fetch = jest.fn();
});

describe("downloadIconAssets", () => {
	it("downloads the font, stores icons, and returns the local uri", async () => {
		downloadAsync.mockResolvedValue({
			status: 200,
			uri: "file:///doc/fonts/ArkhamIcons.ttf",
		});
		(global.fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => icons,
		});
		save.mockResolvedValue(undefined);

		const result = await downloadIconAssets();

		expect(makeDirectoryAsync).toHaveBeenCalledWith("file:///doc/fonts/", {
			intermediates: true,
		});
		expect(downloadAsync).toHaveBeenCalledWith(
			"https://example.com/fonts/icons.ttf",
			"file:///doc/fonts/ArkhamIcons.ttf",
		);
		expect(save).toHaveBeenCalledWith(icons);
		expect(result).toEqual({
			fontUri: "file:///doc/fonts/ArkhamIcons.ttf",
			icons,
		});
	});

	it("fails when the font download status is not 200", async () => {
		downloadAsync.mockResolvedValue({ status: 500, uri: "file:///bad" });
		(global.fetch as jest.Mock).mockResolvedValue({
			ok: true,
			json: async () => icons,
		});

		await expect(downloadIconAssets()).rejects.toThrow(
			"Icon font download failed: 500",
		);
	});

	it("fails when the icons json request fails", async () => {
		downloadAsync.mockResolvedValue({
			status: 200,
			uri: "file:///doc/fonts/ArkhamIcons.ttf",
		});
		(global.fetch as jest.Mock).mockResolvedValue({ ok: false, status: 404 });

		await expect(downloadIconAssets()).rejects.toThrow(
			"Icon json download failed: 404",
		);
	});
});
