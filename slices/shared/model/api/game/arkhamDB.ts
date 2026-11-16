import type { Faction } from "../../features";

export type ArkhamDBInvestigatorCard = {
	code: string;
	flavor: string;
	name: string;
	subname: string;
	text: string;
	traits: string;
	faction_code: Faction;
};

export type ArkhamDBCard = ArkhamDBInvestigatorCard & {
	type_code: string;
};
