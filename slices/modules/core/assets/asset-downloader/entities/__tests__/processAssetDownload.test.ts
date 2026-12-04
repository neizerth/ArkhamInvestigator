import { combineReducers } from "@reduxjs/toolkit";
import { createSagaTester, flush } from "@shared/lib/test/createSagaTester";
import { END } from "redux-saga";
import assetDownloader from "../../shared/lib/store/assetDownloader";
import {
	assetDownloadEnd,
	processAssetDownload,
} from "../processAssetDownload/processAssetDownload";
import { processAssetDownloadSaga } from "../processAssetDownload/processAssetDownloadSaga";

type Emit = (item: unknown) => void;

const emitters: Emit[] = [];

jest.mock("../processAssetDownload/downloadChannel", () => {
	const { eventChannel } = jest.requireActual("redux-saga");
	return {
		downloadChannel: () =>
			eventChannel((emit: Emit) => {
				emitters.push(emit);
				return () => {};
			}),
	};
});

const reducer = combineReducers({ assetDownloader });

const payload = (name: string) => ({
	url: `https://example.com/${name}.zip`,
	diskPath: `${name}.zip`,
});

const ends = (tester: { ofType(type: string): unknown[] }) =>
	tester
		.ofType(assetDownloadEnd.type)
		.map((action) => (action as ReturnType<typeof assetDownloadEnd>).payload);

describe("processAssetDownload", () => {
	beforeEach(() => {
		emitters.length = 0;
	});

	it("finishes with the downloaded uri", async () => {
		const tester = createSagaTester({ reducer });
		tester.run(processAssetDownloadSaga);
		tester.dispatch(processAssetDownload(payload("a")));
		await flush();

		emitters[0]?.({
			type: "result",
			value: { uri: payload("a").url, status: 200 },
		});
		emitters[0]?.(END);
		await flush();

		expect(ends(tester)).toEqual([
			expect.objectContaining({
				url: payload("a").url,
				status: "success",
				uri: payload("a").url,
			}),
		]);
	});

	it("reports a channel error", async () => {
		const tester = createSagaTester({ reducer });
		tester.run(processAssetDownloadSaga);
		tester.dispatch(processAssetDownload(payload("a")));
		await flush();

		emitters[0]?.({ type: "error", value: new Error("disk") });
		await flush();

		expect(ends(tester)).toEqual([
			expect.objectContaining({
				url: payload("a").url,
				status: "error",
			}),
		]);
	});
});
