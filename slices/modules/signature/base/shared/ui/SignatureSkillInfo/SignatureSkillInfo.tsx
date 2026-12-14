import * as C from "./SignatureSkillInfo.components";

export type SignatureSkillInfoProps = {
	agility: number;
	intellect: number;
	combat: number;
	willpower: number;
};

export const SignatureSkillInfo = ({
	agility,
	intellect,
	combat,
	willpower,
}: SignatureSkillInfoProps) => {
	return (
		<C.Container>
			<C.Skill value={willpower} skillType="willpower" />
			<C.Skill value={intellect} skillType="intellect" />
			<C.Skill value={combat} skillType="combat" />
			<C.Skill value={agility} skillType="agility" />
		</C.Container>
	);
};
