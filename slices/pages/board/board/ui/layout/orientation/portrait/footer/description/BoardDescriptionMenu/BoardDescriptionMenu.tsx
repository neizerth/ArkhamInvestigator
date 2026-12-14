import {
	changeBoardSignatureDetails,
	replaceBoardSignature,
} from "@modules/board/base/features/signature";
import { setShowDescription } from "@modules/board/base/shared/lib";
import { ArtworksFragment } from "@modules/core/theme/shared/ui";
import { useAppDispatch } from "@shared/lib";
import { useCallback } from "react";
import type { ViewProps } from "react-native-svg/lib/typescript/fabric/utils";
import * as C from "./BoardDescriptionMenu.components";

export type BoardDescriptionMenuProps = ViewProps;

export const BoardDescriptionMenu = (props: BoardDescriptionMenuProps) => {
	const dispatch = useAppDispatch();

	const hide = useCallback(async () => {
		dispatch(setShowDescription(false));
	}, [dispatch]);

	const onDetailsChange = useCallback(async () => {
		dispatch(changeBoardSignatureDetails());
	}, [dispatch]);

	const onChangeInvestigator = useCallback(async () => {
		dispatch(replaceBoardSignature());
	}, [dispatch]);

	return (
		<C.Container {...props}>
			<C.ChangeInvestigator
				icon="change-investigator"
				onPress={onChangeInvestigator}
			/>
			<ArtworksFragment>
				<C.Button icon="investigator" onPress={onDetailsChange} />
			</ArtworksFragment>
			<C.Hide onPress={hide} />
		</C.Container>
	);
};
