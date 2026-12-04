import { color, font, size } from "@shared/config";
import {
	Button as BaseButton,
	Input as BaseInput,
	Row as BaseRow,
	Section as BaseSection,
} from "@shared/ui";
import { ContentPage } from "@widgets/content";
import { StoreCheckbox } from "@widgets/control/store-checkbox";
import { View } from "react-native";
import styled from "styled-components/native";

export const Page = styled(ContentPage).attrs({
	contentStyle: {
		paddingLeft: size.gap.default,
		paddingRight: size.gap.default,
	},
})`
`;

export const Section = styled(BaseSection).attrs({
	bodyStyle: {
		gap: size.gap.default,
	},
})`
`;

export const Button = styled(BaseButton).attrs({
	textStyle: {
		fontSize: font.size.default,
	},
})`
	flex: 1;
`;

export const Container = styled(View)`
  background-color: ${color.dark40};
  flex: 1;
  align-self: stretch;
`;

export const Content = styled(View)`
  gap: ${size.gap.large}px;
  width: 100%;
`;

export const Row = styled(BaseRow)`
  flex-direction: row;
  align-items: center;
  align-self: stretch;
  width: 100%;
`;

export const Status = styled(View)`
  padding: ${size.gap.default}px;
  background-color: ${color.dark30};
  border-radius: ${size.borderRadius.default}px;
  width: 100%;
  gap: ${size.gap.small}px;
`;

export const UrlInput = styled(BaseInput).attrs({
	autoCapitalize: "none",
	autoCorrect: false,
	// Input forwards `style` to TextInput; container needs explicit stretch.
	containerStyle: {
		flex: 1,
		width: "100%",
		alignSelf: "stretch",
	},
	style: {
		width: "100%",
	},
})`
  flex: 1;
  width: 100%;
  align-self: stretch;
`;

export const Checkbox = styled(StoreCheckbox)`
  flex: 1;
`;
