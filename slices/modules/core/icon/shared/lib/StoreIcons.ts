import { Storage } from "@modules/core/storage/shared/lib";
import type { ArkhamIcon } from "@shared/model";

const key = "icons.data";

export const StoreIcons = {
	save: (data: ArkhamIcon[]) =>
		Storage.save({
			key,
			data,
		}),
	load: () => Storage.load<ArkhamIcon[]>({ key }),
	exists: () => Storage.has({ key }),
};
