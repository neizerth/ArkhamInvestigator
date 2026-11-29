import { fingerprintOtaHosts } from "../../../entities/otaHost/lib/fingerprintOtaHosts";
import { mergeOtaHosts } from "../../../entities/otaHost/lib/mergeOtaHosts";

/**
 * Decision helpers used by init/probe policy — keep in sync with initOtaHostsSaga.
 */
const shouldProbe = (merged: string[], previousFingerprint: string) =>
	fingerprintOtaHosts(merged) !== previousFingerprint;

describe("ota host probe policy", () => {
	it("skips probe when fingerprint unchanged", () => {
		const merged = mergeOtaHosts(["https://a"], ["https://b"]);
		const fp = fingerprintOtaHosts(merged);
		expect(shouldProbe(merged, fp)).toBe(false);
	});

	it("probes when remote hosts appear", () => {
		const before = mergeOtaHosts(["https://a"], []);
		const after = mergeOtaHosts(["https://a"], ["https://b"]);
		expect(shouldProbe(after, fingerprintOtaHosts(before))).toBe(true);
	});

	it("probes when env host list changes order effect via merge", () => {
		const previous = fingerprintOtaHosts(["https://a", "https://b"]);
		const merged = mergeOtaHosts(["https://b", "https://a"], []);
		expect(shouldProbe(merged, previous)).toBe(true);
	});
});
