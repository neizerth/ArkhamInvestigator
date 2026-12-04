import { TouchableOpacity } from "@modules/core/touch/shared/ui";
import styled from "styled-components/native";
import { size } from "../../../../config";

export const Container = styled(TouchableOpacity)`
  padding: ${size.gap.default}px;
`;
