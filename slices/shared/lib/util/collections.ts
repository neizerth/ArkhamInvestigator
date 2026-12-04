import { includesBy } from "./criteria";

export const collect = <T>(data?: T | readonly T[] | null): T[] => {
	if (data == null) {
		return [];
	}

	return (Array.isArray(data) ? data : [data]) as T[];
};

export const toggleBy = <T>(
	hasItem: (item: T) => boolean,
	item: T,
	data: T[],
) =>
	includesBy(hasItem, data)
		? data.filter((item) => !hasItem(item))
		: [...data, item];

export const safeIndexOf = <T>(item: T | undefined, data: T[]) =>
	item !== undefined ? data.indexOf(item) : -1;

export const arrayIf = <T>(condition: boolean, item: T) =>
	condition ? [item] : [];

export const splitIntoGroups = <T>(
	data: readonly T[],
	groupSize: number,
): T[][] => {
	const groups: T[][] = [];
	for (let i = 0; i < data.length; i += groupSize) {
		groups.push(data.slice(i, i + groupSize));
	}
	return groups;
};

export const getListNext = <T>(data: T[], index: number) => {
	const nextIndex = Math.min(data.length - 1, index + 1);

	return data[nextIndex];
};

export const getListPrev = <T>(data: T[], index: number) => {
	const prevIndex = Math.max(0, index - 1);
	return data[prevIndex];
};

export const getLoopNext = <T>(data: T[], index: number) => {
	const nextIndex = (index + 1) % data.length;

	return data[nextIndex];
};

export const getLoopPrev = <T>(data: T[], index: number) => {
	const prevIndex = index === 0 ? data.length - 1 : index - 1;
	return data[prevIndex];
};

export const getRandomItem = <T>(data: T[]) => {
	return data[Math.floor(Math.random() * data.length)];
};
