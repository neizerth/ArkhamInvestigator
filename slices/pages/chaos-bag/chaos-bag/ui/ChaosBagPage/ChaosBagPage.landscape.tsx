import { useGoBack, usePage } from "@modules/core/router/shared/lib";
import { selectReferenceCard } from "@modules/stories/shared/lib";
import { routes } from "@shared/config";
import { truncate, useAppSelector } from "@shared/lib";
import { Delay } from "@shared/ui";
import { useTranslation } from "react-i18next";
import { ChaosBagPageActions as Actions } from "../ChaosBagPageActions";
import * as C from "./ChaosBagPage.components";

export const ChaosBagPageLandscape = () => {
	const referenceCard = useAppSelector(selectReferenceCard);

	const goBack = useGoBack();
	const { t } = useTranslation();

	const goToPage = usePage();

	const label = referenceCard?.name ?? t`Scenario reference`;

	return (
		<C.LandscapeContainer>
			<C.LandscapeBar title={t`Chaos bag`} onBack={goBack}>
				<C.Reference>
					<C.ReferenceButton
						text={truncate(label, 100)}
						icon="list2"
						onPress={goToPage(routes.chaosBagReferenceEdit)}
					/>
				</C.Reference>
			</C.LandscapeBar>
			<C.LandscapeContent>
				<C.LandscapeActions>
					<Actions />
				</C.LandscapeActions>
				<Delay>
					<C.Bag horizontal />
				</Delay>
			</C.LandscapeContent>
		</C.LandscapeContainer>
	);
};
