import type { AppTheme } from "@shared/model/common";

declare module "styled-components" {
	export interface DefaultTheme extends AppTheme {}
}

// Native DefaultTheme is declared in this module, not re-exported from "styled-components".
declare module "styled-components/native/dist/models/ThemeProvider" {
	export interface DefaultTheme extends AppTheme {}
}
