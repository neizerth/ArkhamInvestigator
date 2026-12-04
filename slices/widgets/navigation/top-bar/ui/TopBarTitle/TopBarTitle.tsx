import { Title, type TitleProps } from "@shared/ui";
import styled from "styled-components/native";

export type TopBarTitleProps = TitleProps;

export const TopBarTitle = styled(Title)`
  flex: 1;
  font-size: ${({ theme }) => theme.font.size.medium}px;
`;
