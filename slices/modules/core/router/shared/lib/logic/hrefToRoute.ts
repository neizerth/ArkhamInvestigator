import type { Href } from "expo-router";
import { isString } from "ramda-adjunct";

export const hrefToRoute = (href: Href) => {
	if (isString(href)) {
		return href;
	}
	return href.pathname;
};
