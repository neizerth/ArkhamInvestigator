export const getHeader = (
	headers: Headers,
	name: string,
): string | undefined => {
	const value = headers.get(name);
	return value ?? undefined;
};

export const protocolHeaders = (): HeadersInit => ({
	"expo-protocol-version": "1",
	"expo-sfv-version": "0",
	"cache-control": "private, max-age=0",
});

export const jsonHeaders = (): HeadersInit => ({
	...protocolHeaders(),
	"content-type": "application/json",
});

export const expoJsonHeaders = (): HeadersInit => ({
	...protocolHeaders(),
	"content-type": "application/expo+json",
});
