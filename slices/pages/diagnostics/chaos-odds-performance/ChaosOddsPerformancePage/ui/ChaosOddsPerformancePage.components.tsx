import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import { Button, Checkbox, Row, Table } from "@shared/ui";
import { ContentPage } from "@widgets/content";
import { View } from "react-native";
import styled from "styled-components/native";

export const Page = styled(ContentPage)`
`;

export const Content = styled(View)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const List = styled(Table)`
`;

export const Actions = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.small}px;
  justify-content: space-between;
`;

export const TitleCell = styled(View)`
`;

export const AutoRun = styled(Checkbox)`
`;

export const Action = styled(Button)`
  flex: 1;
`;

export const Run = styled(Button)`
  justify-content: center;
`;

export const Result = styled(TouchableOpacity)`
  align-items: center;
  justify-content: center;
  min-height: 35px;
`;
