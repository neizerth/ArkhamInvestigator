import { fingerprintOtaHosts } from "../fingerprintOtaHosts";

describe("fingerprintOtaHosts", () => {
	it("joins hosts with newlines", () => {
		expect(fingerprintOtaHosts(["https://a", "https://b"])).toBe(
			"https://a\nhttps://b",
		);
	});

	it("is empty for empty list", () => {
		expect(fingerprintOtaHosts([])).toBe("");
	});

	it("changes when order changes", () => {
		expect(fingerprintOtaHosts(["a", "b"])).not.toBe(
			fingerprintOtaHosts(["b", "a"]),
		);
	});
});
