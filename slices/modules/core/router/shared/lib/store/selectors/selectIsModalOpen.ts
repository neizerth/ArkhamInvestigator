import { selectModalId } from "@modules/core/modal/shared/base/lib/store/modal";
import type { RootState } from "@shared/model";
import { selectIsRouteModalOpen } from "./selectIsRouteModalOpen";

export const selectIsModalOpen = (state: RootState) => {
	const isRouteModalOpen = selectIsRouteModalOpen(state);
	const isModalOpen = selectModalId(state);

	return isRouteModalOpen || isModalOpen;
};
