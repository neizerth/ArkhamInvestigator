import type { PropsWithChildren } from "react";
import { AppLoader } from "../../AppLoader";
import { useOtaDownloadActive } from "../../AppLoader/useAppLoaderProgress";
import { useAppLoad } from "./useAppLoad";

export const AppLoadProvider = ({ children }: PropsWithChildren) => {
	const loaded = useAppLoad();
	const otaDownloading = useOtaDownloadActive();

	if (!loaded || otaDownloading) {
		return <AppLoader />;
	}

	return children;
};
