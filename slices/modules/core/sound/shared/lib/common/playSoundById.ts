import { soundAssets } from "@assets/sounds";
import { delay } from "@shared/lib";
import { createAudioPlayer } from "expo-audio";
import type { SoundId } from "../../model";

type Options = {
	soundId: SoundId;
	volume: number;
};

type ReleasablePlayer = {
	remove: () => void;
	release?: () => void;
};

export const playSoundById = async ({ soundId, volume }: Options) => {
	const source = soundAssets[soundId];

	const player = createAudioPlayer(source);
	player.volume = volume;

	await player.seekTo(0);

	const durationMs = Math.max(0, player.duration * 1000);
	player.play();

	await delay(durationMs);

	const releasable = player as typeof player & ReleasablePlayer;
	releasable.remove();
	releasable.release?.();
};
