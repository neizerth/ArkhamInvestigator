import { Row } from "@shared/ui";
import styled from "styled-components/native";
import { SignatureSkillPreview } from "../SignatureSkillPreview";

export const Container = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const Skill = styled(SignatureSkillPreview)`

`;
