import { clearChaosBag } from "@modules/chaos-bag/base/entities/lib";
import { selectChaosTokenCount } from "@modules/chaos-bag/base/shared/lib";
import { useLandscapeOrientation } from "@modules/core/device/entities/base/lib";
import { usePage } from "@modules/core/router/shared/lib";
import { selectStory } from "@modules/stories/shared/lib";
import { routes } from "@shared/config";
import { useAppDispatch, useAppSelector } from "@shared/lib";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import type { ViewProps } from "react-native";
import * as C from "./ChaosBagPageActions.components";

export const ChaosBagPageActions = (props: ViewProps) => {
	const dispatch = useAppDispatch();
	const story = useAppSelector(selectStory);
	const count = useAppSelector(selectChaosTokenCount);
	const landscape = useLandscapeOrientation();
	const { t } = useTranslation();
	const goToPage = usePage();

	const difficultyLevels = story?.difficultyLevels || [];
	const canFillChaosBag = difficultyLevels.length > 0;
	const clearLabel = canFillChaosBag && !landscape ? "" : t`Clear`;

	const clear = useCallback(() => {
		dispatch(clearChaosBag());
	}, [dispatch]);

	return (
		<C.Container {...props}>
			{count > 0 && (
				<C.ClearButton text={clearLabel} icon="trash" onPress={clear} />
			)}

			{canFillChaosBag && (
				<C.SetupButton
					text={t`Fill`}
					icon="chaos-bag-thin"
					onPress={goToPage(routes.chaosBagFill)}
				/>
			)}
		</C.Container>
	);
};
