import { useAssetDownloadProgress } from "@modules/core/assets/asset-downloader/shared/lib/hooks";
import { selectExternalImagesReady } from "@modules/core/assets/base/shared/lib";
import { useAssetImageProgress } from "@modules/core/assets/base/shared/lib/hooks";
import { selectArtworksEnabled } from "@modules/core/theme/shared/lib";
import { useAppSelector } from "@shared/lib";
import * as Updates from "expo-updates";
import { useEffect, useState } from "react";
import { selectOtaDownloading } from "../../../entities/otaHost";

const getProgress = (local: number, external: number) => {
	return Math.round(0.2 * local + 0.8 * external);
};

export const useAppLoaderProgress = () => {
	const local = useAssetImageProgress();
	const external = useAssetDownloadProgress();
	const { isDownloading, downloadProgress } = Updates.useUpdates();
	const otaDownloading = useAppSelector(selectOtaDownloading);

	const externalImagesReady = useAppSelector(selectExternalImagesReady);
	const artworksEnabled = useAppSelector(selectArtworksEnabled);
	const [imagesReady, setImagesReady] = useState(externalImagesReady);
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		if (external.progress >= 100 && !imagesReady) {
			setImagesReady(true);
			setProgress(getProgress(local.progress, external.progress));
		}
	}, [external.progress, imagesReady, local.progress]);

	if (isDownloading || otaDownloading) {
		return Math.round((downloadProgress ?? 0) * 100);
	}

	if (!artworksEnabled) {
		return local.progress;
	}

	if (!imagesReady) {
		return getProgress(local.progress, external.progress);
	}

	// Scale local progress from transitionProgress to 100
	const scaledProgress = progress + (100 - progress) * (local.progress / 100);

	return Math.round(scaledProgress);
};

export const useOtaDownloadActive = () => {
	const { isDownloading } = Updates.useUpdates();
	const otaDownloading = useAppSelector(selectOtaDownloading);
	return isDownloading || otaDownloading;
};
