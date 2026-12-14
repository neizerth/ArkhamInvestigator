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
import { selectChaosBagEnabled } from "@modules/chaos-bag/base/entities/lib";
import { useAppSelector, useDispatchAction } from "@shared/lib";
import type { ViewProps } from "react-native";
import { Sidebar } from "../../Sidebar";
import * as C from "./LeftSidebar.components";

export type LeftSidebarProps = ViewProps;

export const LeftSidebar = ({ ...props }: LeftSidebarProps) => {
	const chaosBagEnabled = useAppSelector(selectChaosBagEnabled);
	const canUndo = useAppSelector(selectCanUndo("current"));
	const canRedo = useAppSelector(selectCanRedo("current"));

	const onUndo = useDispatchAction(undo);
	const onRedo = useDispatchAction(redo);
	const onBeginHistory = useDispatchAction(beginHistory);
	const onReturnToNow = useDispatchAction(returnToNow);

	return (
		<Sidebar {...props}>
			<C.Container>
				<C.Buttons>
					<C.HistoryGroup>
						<C.Button
							onPress={onRedo}
							onLongPress={onReturnToNow}
							disabled={!canRedo}
							icon="redo"
						/>
						<C.Button
							onPress={onUndo}
							onLongPress={onBeginHistory}
							disabled={!canUndo}
							icon="undo"
						/>
					</C.HistoryGroup>

					{chaosBagEnabled && (
						<C.Group>
							<C.ChaosBag />
						</C.Group>
					)}
				</C.Buttons>
			</C.Container>
		</Sidebar>
	);
};
