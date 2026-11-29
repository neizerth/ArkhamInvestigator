/** Stable fingerprint of the merged candidate host list. */
export const fingerprintOtaHosts = (hosts: string[]): string =>
	hosts.join("\n");
