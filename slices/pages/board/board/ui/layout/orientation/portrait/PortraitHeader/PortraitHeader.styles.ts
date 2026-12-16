import type { HeaderLayoutType } from "../../../../../model";

type Options = {
	direction: HeaderLayoutType;
	gap: number;
};

export const getHeaderStyle = ({ direction, gap }: Options) => {
	return {
		flexDirection: direction,
		gap: direction === "column" ? gap : 0,
	};
};

export const getSkillsStyle = ({ direction, gap }: Options) => {
	return {
		marginLeft: direction === "row" ? -gap : 0,
	};
};
