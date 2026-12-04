import { Row as BaseRow } from "@shared/ui";
import { View } from "react-native";
import styled from "styled-components/native";
import { DEFAULT_PORTRAIT_DESCRIPTION_HEIGHT } from "../../../../../../config";

export const Container = styled(View)`
  padding-top: 0px;
  padding-bottom: ${DEFAULT_PORTRAIT_DESCRIPTION_HEIGHT + 5}px;
`;

export const Row = styled(BaseRow)`
  justify-content: space-between;
  align-items: center;
`;

export const Investigator = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.default}px;
`;

export const Stats = styled(Row)`
  padding: 0 0 0 ${({ theme }) => theme.size.gap.default}px;
`;

export const MainStats = styled(Row)`
  gap: ${({ theme }) => theme.size.gap.medium}px;
`;
