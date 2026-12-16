import {
	selectBoardIsParallel,
	selectBoardIsUnique,
} from "@modules/board/base/entities/base/lib";
import { leaveBoard } from "@modules/board/base/features/leave-board/leaveBoard";
import {
	selectBoardProp,
	selectIsSingleBoard,
	selectNonUniqueId,
	setNextBoardIndex,
	setPrevBoardIndex,
	useBoardId,
} from "@modules/board/base/shared/lib";
import { CustomModalId } from "@modules/core/modal/entities/base/config";
import { openModal } from "@modules/core/modal/shared/base/lib";
import { selectBoardFaction } from "@modules/mechanics/board/base/entities/lib";
import { SignatureTitleMemo as SignatureTitle } from "@modules/signature/base/entities/ui";
import { routes } from "@shared/config";
import {
	type WithSizeOptions,
	useAppDispatch,
	useAppSelector,
	useDispatchAction,
} from "@shared/lib";
import { useCallback } from "react";
import type { ViewProps, ViewStyle } from "react-native";

export type BoardTitleProps = ViewProps &
	WithSizeOptions & {
		contentContainerStyle?: ViewStyle;
	};

export const BoardTitle = (props: BoardTitleProps) => {
	const dispatch = useAppDispatch();
	const boardId = useBoardId();

	const onNextPress = useDispatchAction(setNextBoardIndex);
	const onPrevPress = useDispatchAction(setPrevBoardIndex);

	const isSingle = useAppSelector(selectIsSingleBoard);
	const faction = useAppSelector(selectBoardFaction(boardId));

	const pressableTitle = !isSingle;

	const onTitlePress = useCallback(() => {
		if (isSingle) {
			return false;
		}
		dispatch(leaveBoard(routes.overview));
	}, [dispatch, isSingle]);

	const onPress = useCallback(() => {
		if (!pressableTitle) {
			return false;
		}
		dispatch(
			openModal({
				id: CustomModalId.factionSelect,
			}),
		);
	}, [dispatch, pressableTitle]);

	const entityId = useAppSelector(selectNonUniqueId(boardId));
	const isParallel = useAppSelector(selectBoardIsParallel(boardId));
	const unique = useAppSelector(selectBoardIsUnique(boardId));

	const investigator = useAppSelector(
		selectBoardProp({
			prop: "investigator",
			boardId,
		}),
	);

	const { name, subname, locale } = investigator;

	const titleProps = {
		entityId,
		parallel: isParallel,
		onNextPress,
		onPrevPress,
		pressable: pressableTitle,
		onTitlePress,
		onPress,
		name,
		subname,
		faction,
		language: locale,
		single: isSingle,
		unique,
		showArrows: !isSingle,
	};

	return <SignatureTitle {...props} {...titleProps} />;
};
