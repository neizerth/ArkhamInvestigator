import { probeFirstAliveOtaHost, probeOtaHost } from "../probeOtaHost";

const mockFetch = jest.fn();

beforeEach(() => {
	jest.clearAllMocks();
	global.fetch = mockFetch as unknown as typeof fetch;
});

describe("probeOtaHost", () => {
	it("returns true when fetch resolves", async () => {
		mockFetch.mockResolvedValue({ ok: true, status: 200 });
		await expect(probeOtaHost("https://alive.example")).resolves.toBe(true);
	});

	it("returns false when fetch rejects", async () => {
		mockFetch.mockRejectedValue(new Error("network"));
		await expect(probeOtaHost("https://dead.example")).resolves.toBe(false);
	});
});

describe("probeFirstAliveOtaHost", () => {
	it("returns the first reachable host", async () => {
		mockFetch
			.mockRejectedValueOnce(new Error("fail"))
			.mockResolvedValueOnce({ ok: true, status: 200 });

		await expect(
			probeFirstAliveOtaHost([
				"https://dead.example",
				"https://alive.example",
				"https://later.example",
			]),
		).resolves.toBe("https://alive.example");

		expect(mockFetch).toHaveBeenCalledTimes(2);
	});

	it("returns null when none respond", async () => {
		mockFetch.mockRejectedValue(new Error("fail"));
		await expect(
			probeFirstAliveOtaHost(["https://a", "https://b"]),
		).resolves.toBeNull();
	});
});
