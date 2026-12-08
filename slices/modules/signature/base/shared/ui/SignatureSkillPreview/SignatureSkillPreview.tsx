import { useBreakpoint } from "@modules/core/device/shared/lib";
import type { IconNumberProps } from "@modules/core/icon/shared/ui";
import type { PropsWithSkill } from "@shared/model/ui";
import { Container, Icon, Value } from "./SignatureSkillPreview.components";

export type SignatureSkillPreviewProps = IconNumberProps &
	PropsWithSkill & {
		value: number;
	};

export const SignatureSkillPreview = ({
	value,
	skillType,
}: SignatureSkillPreviewProps) => {
	const { breakpoint } = useBreakpoint();
	return (
		<Container>
			<Value value={value} breakpoint={breakpoint} />
			<Icon skillType={skillType} breakpoint={breakpoint} />
		</Container>
	);
};
