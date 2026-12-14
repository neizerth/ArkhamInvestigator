import { createContext, useContext } from "react";

export const BoardContext = createContext<number>(-1);

export const useBoardId = () => {
	const boardId = useContext(BoardContext);
	return boardId;
};
