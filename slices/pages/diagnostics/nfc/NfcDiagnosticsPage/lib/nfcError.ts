export const isNfcCancelled = (error: unknown): boolean => {
	if (error == null) {
		return true;
	}

	if (typeof error === "string") {
		const value = error.trim().toLowerCase();
		return (
			value.length === 0 ||
			value.includes("cancel") ||
			value.includes("user") ||
			value === "null" ||
			value === "undefined"
		);
	}

	if (error instanceof Error) {
		const value = error.message.trim().toLowerCase();
		return (
			value.length === 0 ||
			value.includes("cancel") ||
			value.includes("session invalidated") ||
			value.includes("user")
		);
	}

	if (typeof error === "object") {
		const record = error as { message?: unknown; status?: unknown };
		const message =
			typeof record.message === "string" ? record.message.trim() : "";
		if (message.length === 0) {
			return true;
		}
		const lower = message.toLowerCase();
		return lower.includes("cancel") || lower.includes("user");
	}

	return String(error).trim().length === 0;
};

export const formatNfcFailure = (action: "scan" | "write", error: unknown) => {
	if (isNfcCancelled(error)) {
		return "Cancelled";
	}

	const message =
		error instanceof Error
			? error.message.trim()
			: typeof error === "string"
				? error.trim()
				: String(error).trim();

	return message.length > 0
		? `NFC ${action} failed: ${message}`
		: `NFC ${action} failed`;
};
