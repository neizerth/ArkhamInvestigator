import { APP_VERSION } from "@shared/config/app";
import * as semver from "semver";

export const isOutdatedAppVersion = (minVersion: string) => {
	if (!semver.valid(APP_VERSION) || !semver.valid(minVersion)) {
		return false;
	}
	return semver.lt(APP_VERSION, minVersion);
};
