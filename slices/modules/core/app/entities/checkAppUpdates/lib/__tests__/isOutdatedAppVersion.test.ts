import { isOutdatedAppVersion } from "../isOutdatedAppVersion";

describe("isOutdatedAppVersion", () => {
	it("does not throw when min version is missing", () => {
		expect(isOutdatedAppVersion(undefined as unknown as string)).toBe(false);
	});

	it("returns a boolean for a semver bound", () => {
		expect(typeof isOutdatedAppVersion("0.0.1")).toBe("boolean");
		expect(typeof isOutdatedAppVersion("999.0.0")).toBe("boolean");
	});
});
