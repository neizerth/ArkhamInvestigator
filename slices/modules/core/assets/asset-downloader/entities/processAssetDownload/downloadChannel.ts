import { END, eventChannel } from "redux-saga";
import type { InitAssetDownloadPayload } from "../../shared/lib";

import * as FileSystem from "expo-file-system/legacy";

export type DownloadChannelData =
	| {
			type: "progress";
			value: FileSystem.DownloadProgressData;
	  }
	| {
			type: "error";
			value: Error;
	  }
	| {
			type: "result";
			value?: FileSystem.FileSystemDownloadResult;
	  };

export const downloadChannel = ({
	url,
	diskPath,
}: InitAssetDownloadPayload) => {
	return eventChannel<DownloadChannelData>((emit) => {
		const path = FileSystem.documentDirectory + diskPath;

		const downloadResumable = FileSystem.createDownloadResumable(
			url,
			path,
			{},
			(progress) => {
				emit({
					type: "progress",
					value: progress,
				});
			},
		);

		let settled = false;

		downloadResumable
			.downloadAsync()
			.then((result) => {
				settled = true;
				emit({
					type: "result",
					value: result,
				});
				emit(END);
			})
			.catch((error) => {
				settled = true;
				emit({
					type: "error",
					value: new Error(error),
				});
			});

		return () => {
			if (settled) {
				return;
			}
			downloadResumable.pauseAsync().catch(() => {});
		};
	});
};
