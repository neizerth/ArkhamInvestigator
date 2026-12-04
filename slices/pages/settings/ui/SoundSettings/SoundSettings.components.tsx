import { size } from "@shared/config";
import { StoreCheckbox } from "@widgets/control/store-checkbox";
import { StoreSelect } from "@widgets/control/store-select";
import { StoreSlider } from "@widgets/control/store-slider";
import { View } from "react-native";
import styled from "styled-components/native";

export const Container = styled(View)`
  gap: ${size.gap.default}px;
`;

export const Row = styled(View)`
  flex: 1;
`;

export const Select = styled(StoreSelect)`
  flex: 1
`;

export const Checkbox = styled(StoreCheckbox)`
  flex: 1;
  justify-content: flex-end;
`;

export const Slider = styled(StoreSlider)`

`;
