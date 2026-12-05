import { createSelector } from "@reduxjs/toolkit";
import { selectSignatureGroups } from "../signature";

import { APP_VERSION } from "@shared/config/app";
import * as semver from "semver";

export const selectAvailableSignatureGroups = createSelector(
	[selectSignatureGroups],
	(groups) => {
		return groups.filter(({ signatures }) => {
			return signatures.every(({ min_version, max_version }) => {
				if (!semver.valid(APP_VERSION)) {
					return true;
				}
				if (
					min_version &&
					semver.valid(min_version) &&
					!semver.gte(APP_VERSION, min_version)
				) {
					return false;
				}
				if (
					max_version &&
					semver.valid(max_version) &&
					!semver.lte(APP_VERSION, max_version)
				) {
					return false;
				}
				return true;
			});
		});
	},
);
