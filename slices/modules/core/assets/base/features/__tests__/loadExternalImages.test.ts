import { appUpdatesChecked } from "@modules/core/app/entities/checkAppUpdates/checkAppUpdates";
import { downloadAsset } from "@modules/core/assets/asset-downloader/entities/downloadAsset/downloadAsset";
import { assetDownloadEnd } from "@modules/core/assets/asset-downloader/entities/processAssetDownload/processAssetDownload";
import { unzip, unzipComplete } from "@modules/core/disk/entities/unzip/unzip";
import { combineReducers } from "@reduxjs/toolkit";
import { createSagaTester } from "@shared/lib/test/createSagaTester";
import type { BuildInfo } from "arkham-investigator-data";
import assets, { setExternalImagesLoaded } from "../../shared/lib/store/assets";
import { downloadExternalImagesSaga } from "../download-external-images/downloadExternalImagesSaga";

const DEFAULT_URL = "https://default.example.com";
const mockArchiveUrl = { value: `${DEFAULT_URL}/images/avif.color.zip` };

jest.mock("../../shared/config", () => ({
	externalImagesArchiveDiskPath: "images.zip",
	externalImagesDiskPath: "images",
	externalImagesFilename: "avif.color.zip",
}));
jest.mock("@modules/core/theme/shared/lib", () => ({
	selectArtworkArchiveUrl: () => mockArchiveUrl.value,
}));
jest.mock("@modules/core/network/shared/lib", () =>
	jest.requireActual(
		"@modules/core/network/shared/lib/store/util/filterInternetIsReachable",
	),
);

const reducer = combineReducers({ assets });

const buildInfo = {
	assets: [{ filename: "avif.color.zip", size: 100 }],
} as unknown as BuildInfo;

const setup = () => {
	const tester = createSagaTester({ reducer });

	tester.respond((action) => {
		if (downloadAsset.match(action)) {
			return assetDownloadEnd({
				...action.payload,
				status: "success",
				uri: action.payload.url,
			});
		}
		if (unzip.match(action)) {
			return unzipComplete({ ...action.payload, path: action.payload.dest });
		}
	});

	tester.run(downloadExternalImagesSaga);

	const flags = () => {
		const {
			externalImagesLoaded,
			externalImagesReady,
			externalImagesLoadSettled,
		} = tester.getState().assets;
		return {
			externalImagesLoaded,
			externalImagesReady,
			externalImagesLoadSettled,
		};
	};
	const downloads = () =>
		tester
			.ofType(downloadAsset.type)
			.map(
				(action) => (action as ReturnType<typeof downloadAsset>).payload.url,
			);

	return { tester, flags, downloads };
};

beforeEach(() => {
	jest.useFakeTimers();
	mockArchiveUrl.value = `${DEFAULT_URL}/images/avif.color.zip`;
});

afterEach(() => {
	jest.useRealTimers();
});

describe("downloadExternalImages", () => {
	it("downloads and unpacks the archive after the update check", async () => {
		const { tester, flags, downloads } = setup();

		tester.dispatch(appUpdatesChecked(buildInfo));
		await jest.advanceTimersByTimeAsync(0);

		expect(downloads()).toEqual([mockArchiveUrl.value]);
		expect(flags()).toEqual({
			externalImagesLoaded: true,
			externalImagesReady: true,
			externalImagesLoadSettled: true,
		});
	});

	it("downloads the archive from the selected artwork url", async () => {
		mockArchiveUrl.value = "https://custom.example.com/images/avif.color.zip";
		const { tester, downloads } = setup();

		tester.dispatch(appUpdatesChecked(buildInfo));
		await jest.advanceTimersByTimeAsync(0);

		expect(downloads()).toEqual([mockArchiveUrl.value]);
	});

	it("does not download again when the archive is already on disk", async () => {
		const { tester, downloads, flags } = setup();
		tester.dispatch(setExternalImagesLoaded(true));

		tester.dispatch(appUpdatesChecked(buildInfo));
		await jest.advanceTimersByTimeAsync(0);

		expect(downloads()).toEqual([]);
		expect(tester.ofType(unzip.type)).toHaveLength(0);
		expect(flags().externalImagesLoadSettled).toBe(true);
	});

	it("does nothing when artworks are disabled", async () => {
		mockArchiveUrl.value = undefined as unknown as string;
		const { tester, downloads, flags } = setup();

		tester.dispatch(appUpdatesChecked(buildInfo));
		await jest.advanceTimersByTimeAsync(0);

		expect(downloads()).toEqual([]);
		expect(tester.ofType(unzip.type)).toHaveLength(0);
		expect(flags().externalImagesLoadSettled).toBe(true);
	});
});
