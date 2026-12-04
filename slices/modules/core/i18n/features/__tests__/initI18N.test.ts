import { appStarted } from "@modules/core/app/shared/lib";
import { combineReducers } from "@reduxjs/toolkit";
import { createSagaTester, flush } from "@shared/lib/test/createSagaTester";
import { restoreTranslation } from "../../entities/translation/restoreTranslation/restoreTranslation";
import { setLanguage } from "../../shared/lib";
import i18n from "../../shared/lib/store/i18n";
import { initI18NSaga } from "../init-i18n/initI18NSaga";

jest.mock("@modules/core/i18n/shared/lib/common/StoreTranslation", () => ({
	StoreTranslation: { load: jest.fn(), save: jest.fn() },
}));
jest.mock("../../shared/lib", () => ({
	...jest.requireActual("../../shared/lib/store"),
	...jest.requireActual("../../shared/lib/common"),
}));

const reducer = combineReducers({ i18n });

const setup = (language: string | null) => {
	const tester = createSagaTester({ reducer });
	if (language) {
		tester.dispatch(setLanguage(language));
	}
	tester.run(initI18NSaga);
	return tester;
};

describe("initI18N", () => {
	it("asks to restore the selected language when the app starts", async () => {
		const tester = setup("ru");

		tester.dispatch(appStarted());
		await flush();

		expect(tester.ofType(restoreTranslation.type)).toEqual([
			restoreTranslation("ru"),
		]);
	});

	it("still dispatches restore when no language is selected", async () => {
		const tester = setup(null);

		tester.dispatch(appStarted());
		await flush();

		expect(tester.ofType(restoreTranslation.type)).toEqual([
			restoreTranslation(null),
		]);
	});
});
