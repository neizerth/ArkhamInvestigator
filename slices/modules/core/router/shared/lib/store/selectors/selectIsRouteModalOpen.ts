import type { RootState } from "@shared/model";
import { hrefToRoute } from "../../logic/hrefToRoute";

export const selectIsRouteModalOpen = ({ router }: RootState) =>
	hrefToRoute(router.currentRoute).includes("/modal");
