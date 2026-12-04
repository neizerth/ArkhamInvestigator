import { UnscaledText } from "@shared/ui";
import styled from "styled-components/native";

export const Traits = styled(UnscaledText)`
  text-align: center;
  color: ${({ theme }) => theme.color.text}
`;
