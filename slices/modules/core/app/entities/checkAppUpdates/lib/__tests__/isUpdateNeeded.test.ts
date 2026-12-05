import type { BuildInfo } from "arkham-investigator-data";
import { isUpdateNeeded } from "../isUpdateNeeded";

const info = {
	arkhamCardsUpdates: [],
} as unknown as BuildInfo;

describe("isUpdateNeeded", () => {
	it("does not throw when the build version is missing", () => {
		expect(
			isUpdateNeeded({
				info: { ...info, version: undefined as unknown as string },
				mediaVersion: "1.0.0",
				mediaUpdateTime: "2020-01-01T00:00:00.000Z",
				language: "en",
			}),
		).toBe(true);
	});
});
