import {
	OTA_PROBE_TIMEOUT_MS,
	OTA_REQUEST_HEADERS,
} from "../../../shared/config";

/**
 * Returns true if the host responds (any HTTP status = reachable).
 * Network/timeout errors → false.
 */
export const probeOtaHost = async (
	url: string,
	timeoutMs = OTA_PROBE_TIMEOUT_MS,
): Promise<boolean> => {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeoutMs);

	try {
		await fetch(url, {
			method: "GET",
			headers: OTA_REQUEST_HEADERS,
			signal: controller.signal,
		});
		return true;
	} catch {
		return false;
	} finally {
		clearTimeout(timer);
	}
};

export const probeFirstAliveOtaHost = async (
	hosts: string[],
	timeoutMs = OTA_PROBE_TIMEOUT_MS,
): Promise<string | null> => {
	for (const host of hosts) {
		const alive = await probeOtaHost(host, timeoutMs);
		if (alive) {
			return host;
		}
	}
	return null;
};
