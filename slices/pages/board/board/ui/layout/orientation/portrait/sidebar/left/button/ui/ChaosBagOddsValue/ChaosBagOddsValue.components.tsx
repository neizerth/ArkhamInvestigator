import { Value } from "@shared/ui";
import styled from "styled-components/native";

export const Content = styled(Value)`
  color: ${({ theme }) => theme.color.resource};
  font-size: 42px;
`;
