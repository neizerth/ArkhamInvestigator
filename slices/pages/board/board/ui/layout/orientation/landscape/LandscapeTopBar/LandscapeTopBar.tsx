import { useLeaveBoard } from "@modules/board/base/features/leave-board";
import { replaceBoardSignature } from "@modules/board/base/features/signature";
import {
	beginHistory,
	redo,
	returnToNow,
	undo,
} from "@modules/board/history/features/lib";
import {
	selectCanRedo,
	selectCanUndo,
} from "@modules/board/history/shared/lib";
import { useGoBack } from "@modules/core/router/shared/lib";
import { routes } from "@shared/config";
import { useAppSelector, useDispatchAction } from "@shared/lib";
import type { ViewProps } from "react-native";
import * as C from "./LandscapeTopBar.components";

export const LandscapeTopBar = (props: ViewProps) => {
	const back = useGoBack();
	const replaceSignature = useDispatchAction(replaceBoardSignature);
	const canUndo = useAppSelector(selectCanUndo("current"));
	const canRedo = useAppSelector(selectCanRedo("current"));
	const onUndo = useDispatchAction(undo);
	const onRedo = useDispatchAction(redo);

	const onBeginHistory = useDispatchAction(beginHistory);
	const onReturnToNow = useDispatchAction(returnToNow);

	const goToPage = useLeaveBoard();

	return (
		<C.Container {...props}>
			<C.Button onPress={back} icon="left-arrow" />
			<C.Button onPress={replaceSignature} icon="change-investigator" />
			<C.Button
				disabled={!canUndo}
				onPress={onUndo}
				onLongPress={onBeginHistory}
				icon="undo"
			/>
			<C.Button
				disabled={!canRedo}
				onPress={onRedo}
				onLongPress={onReturnToNow}
				icon="redo"
			/>
			<C.Button icon="info" onPress={goToPage(routes.boardHelp)} />
		</C.Container>
	);
};
