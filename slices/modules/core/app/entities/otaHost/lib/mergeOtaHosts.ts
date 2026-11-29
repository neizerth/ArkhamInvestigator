/**
 * Merge unique OTA hosts: env first (permanent), then remote/data.
 */
export const mergeOtaHosts = (
	envHosts: string[],
	remoteHosts: string[] = [],
): string[] => {
	const seen = new Set<string>();
	const result: string[] = [];

	for (const host of [...envHosts, ...remoteHosts]) {
		const url = host.trim();
		if (!url || seen.has(url)) {
			continue;
		}
		seen.add(url);
		result.push(url);
	}

	return result;
};
