import { selectExternalImagesReady } from "@modules/core/assets/base/shared/lib";
import { useAppSelector } from "@shared/lib";
import { LoadScreenMemo as LoadScreen } from "@shared/ui";
import {
	useAppLoaderProgress,
	useOtaDownloadActive,
} from "./useAppLoaderProgress";

export const AppLoader = () => {
	const progress = useAppLoaderProgress();
	const otaActive = useOtaDownloadActive();

	const externalImagesReady = useAppSelector(selectExternalImagesReady);

	return (
		<LoadScreen
			progress={progress}
			showNumericProgress={otaActive || !externalImagesReady}
		/>
	);
};
