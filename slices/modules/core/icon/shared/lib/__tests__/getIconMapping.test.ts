import type { ArkhamIcon } from "@shared/model";
import { getIconMapping } from "../getIconMapping";

const icon = (name: string, code: number): ArkhamIcon =>
	({
		icon: name,
		code,
		ratio: 1,
		width: 100,
		height: 100,
		circled: false,
		iconSet: "test",
	}) as ArkhamIcon;

describe("getIconMapping", () => {
	it("maps icons by name", () => {
		const health = icon("health", 1);
		const sanity = icon("sanity", 2);

		expect(getIconMapping([health, sanity])).toEqual({
			health,
			sanity,
		});
	});

	it("keeps the last icon when names collide", () => {
		const first = icon("health", 1);
		const second = icon("health", 99);

		expect(getIconMapping([first, second]).health).toBe(second);
	});

	it("returns an empty object for an empty list", () => {
		expect(getIconMapping([])).toEqual({});
	});
});
