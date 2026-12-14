import { BoardLoaderMemo as BoardLoader } from "@modules/board/base/features/load-board/ui";
import {
	BoardContext,
	selectCurrentBoardId,
} from "@modules/board/base/shared/lib";
import { useAppSelector, useLayoutSize } from "@shared/lib";
import { useWindowDimensions } from "react-native";
import { LayoutContext } from "../../config";
import { getHeaderLayout } from "../../lib";
import * as C from "./BoardPage.components";

export const BoardPage = () => {
	const boardId = useAppSelector(selectCurrentBoardId);
	const window = useWindowDimensions();

	const [view, onLayout] = useLayoutSize(window);

	const layout = getHeaderLayout(view);

	const contextValue = {
		view,
		layout,
	};

	return (
		<LayoutContext.Provider value={contextValue}>
			<BoardContext.Provider value={boardId}>
				<BoardLoader>
					<C.Container onLayout={onLayout}>
						<C.Background />
						<C.Layout />
					</C.Container>
				</BoardLoader>
			</BoardContext.Provider>
		</LayoutContext.Provider>
	);
};
