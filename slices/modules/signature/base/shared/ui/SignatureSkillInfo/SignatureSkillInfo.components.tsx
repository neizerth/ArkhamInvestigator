import { Row } from "@shared/ui";
import styled from "styled-components/native";
import { SignatureSkill } from "../SignatureSkill";

export const Container = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.small}px;
`;

export const Skill = styled(SignatureSkill)`

`;
