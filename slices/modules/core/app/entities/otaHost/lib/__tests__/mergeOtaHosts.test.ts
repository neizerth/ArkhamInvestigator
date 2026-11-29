import { mergeOtaHosts } from "../mergeOtaHosts";

describe("mergeOtaHosts", () => {
	it("keeps env hosts first and appends remote", () => {
		expect(
			mergeOtaHosts(
				["https://a.example", "https://b.example"],
				["https://c.example"],
			),
		).toEqual(["https://a.example", "https://b.example", "https://c.example"]);
	});

	it("dedupes while preserving first occurrence order", () => {
		expect(
			mergeOtaHosts(
				["https://a.example", "https://b.example"],
				["https://b.example", "https://c.example", "https://a.example"],
			),
		).toEqual(["https://a.example", "https://b.example", "https://c.example"]);
	});

	it("ignores empty and whitespace entries", () => {
		expect(mergeOtaHosts(["  ", "https://a.example"], ["", "  "])).toEqual([
			"https://a.example",
		]);
	});

	it("returns empty when both lists empty", () => {
		expect(mergeOtaHosts([], [])).toEqual([]);
		expect(mergeOtaHosts([])).toEqual([]);
	});
});
