import type { Box } from "../model";

export const DEFAULT_INVESTIGATORS_API_URL = process.env
	.EXPO_PUBLIC_INVESTIGATORS_API_URL as string;
export const DEFAULT_API_URL = process.env.EXPO_PUBLIC_API_URL as string;
export const DEFAULT_ASSET_URL = process.env.EXPO_PUBLIC_ASSET_URL as string;

let investigatorsApiUrl = DEFAULT_INVESTIGATORS_API_URL;
let apiUrl = DEFAULT_API_URL;
let assetUrl = DEFAULT_ASSET_URL;

export const getInvestigatorsApiUrl = () => investigatorsApiUrl;
export const setInvestigatorsApiUrl = (url: string) => {
	investigatorsApiUrl = url;
};

export const getApiUrl = () => apiUrl;
export const setApiUrl = (url: string) => {
	apiUrl = url;
};

export const getAssetUrl = () => assetUrl;
export const setAssetUrl = (url: string) => {
	assetUrl = url;
};

/**
 * Backward-compatible aliases. Prefer getters for runtime-overridable hosts.
 */
export const INVESTIGATORS_API_URL = DEFAULT_INVESTIGATORS_API_URL;
export const API_URL = DEFAULT_API_URL;
export const ASSET_URL = DEFAULT_ASSET_URL;

/**
 * e2e build (`EXPO_PUBLIC_E2E=true`): iOS `FullWindowOverlay` content is invisible to XCUITest, so
 * Maestro cannot see modals and toasts drawn in it. The e2e build draws them in the tree instead.
 */
export const E2E = process.env.EXPO_PUBLIC_E2E === "true";

export const miniImageSize: Box = {
	width: 484,
	height: 744,
};
