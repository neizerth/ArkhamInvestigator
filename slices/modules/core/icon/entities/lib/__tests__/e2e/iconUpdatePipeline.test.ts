/**
 * Full download → store → cache-read pipeline used by both platforms.
 */
import { StoreIcons } from "@modules/core/icon/shared/lib";
import type { ArkhamIcon } from "@shared/model";
import * as FileSystem from "expo-file-system/legacy";
import { downloadIconAssets } from "../../downloadIconAssets";
import { readCachedIconAssets } from "../../readCachedIconAssets";

jest.mock("expo-file-system/legacy", () => ({
	documentDirectory: "file:///doc/",
	makeDirectoryAsync: jest.fn(),
	downloadAsync: jest.fn(),
	getInfoAsync: jest.fn(),
}));

jest.mock("@modules/core/icon/shared/config", () => ({
	getIconFontPaths: () => ({
		dir: "file:///doc/fonts/",
		font: "file:///doc/fonts/ArkhamIcons.ttf",
	}),
	remoteIconFontUri: "https://example.com/fonts/icons.ttf",
	remoteIconJsonUri: "https://example.com/icons.json",
}));

const mockStorage = new Map<string, unknown>();

jest.mock("@modules/core/icon/shared/lib", () => ({
	StoreIcons: {
		save: jest.fn(async (data: unknown) => {
			mockStorage.set("icons.data", data);
		}),
		load: jest.fn(async () => mockStorage.get("icons.data")),
		exists: jest.fn(async () => mockStorage.has("icons.data")),
	},
}));

const downloadAsync = FileSystem.downloadAsync as jest.Mock;
const getInfoAsync = FileSystem.getInfoAsync as jest.Mock;
const makeDirectoryAsync = FileSystem.makeDirectoryAsync as jest.Mock;

const icons = [
	{ icon: "health", code: 100 },
	{ icon: "sanity", code: 101 },
] as ArkhamIcon[];

beforeEach(() => {
	mockStorage.clear();
	jest.clearAllMocks();
	global.fetch = jest.fn().mockResolvedValue({
		ok: true,
		json: async () => icons,
	});
	downloadAsync.mockResolvedValue({
		status: 200,
		uri: "file:///doc/fonts/ArkhamIcons.ttf",
	});
	getInfoAsync.mockResolvedValue({ exists: true });
	makeDirectoryAsync.mockResolvedValue(undefined);
});

describe("icon update pipeline e2e", () => {
	it("persists downloaded icons so a cold start can restore them", async () => {
		const downloaded = await downloadIconAssets();

		expect(downloaded.icons).toEqual(icons);
		expect(StoreIcons.save).toHaveBeenCalledWith(icons);

		const cached = await readCachedIconAssets();

		expect(cached).toEqual({
			fontUri: "file:///doc/fonts/ArkhamIcons.ttf",
			icons,
		});
	});
});
