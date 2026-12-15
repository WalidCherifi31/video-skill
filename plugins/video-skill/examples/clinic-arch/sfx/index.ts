// This video's sounds: chosen from Soundza (license: SOUNDZA-LICENSE.txt), all reused from the approved
// cozy-toon pilot kit (`from_kit` in manifest.json; peaks measured by tools/sfx_peaks.py). gain is linear against
// the VO at 1.0, before the style's SFX_LEVEL (0.25); mint-arch's sfx.ts decides when the film's own roles play.
import type {SoundBook, SSfx} from '../../../styles/mint-arch/components/sfx';
import manifest from './manifest.json';

import popAWav from './soundza-pop-4.wav';
import popBWav from './soundza-cartoon-pop.wav';
import popCWav from './soundza-bubble-pop-ui-tap.wav';
import chatWav from './soundza-soft-short-phone-chat-message.wav';
import bellWav from './soundza-soft-bell-notification-1.wav';
import dingWav from './soundza-metal-ding-4.wav';
import dullWav from './soundza-dull-impact-hit.wav';
import keyWav from './soundza-keyboard-keystroke-b.wav';
import clickWav from './soundza-soft-ui-button-click.wav';
import shimmerWav from './soundza-glassy-shimmer.wav';
import airWav from './soundza-soft-air-whoosh-2.wav';
import thumpWav from './soundza-bright-thump-ui-tap.wav';

const M = manifest as Record<string, {peak: number}>;
const sfx = (src: string, file: string, gain: number, maxDur?: number): SSfx => ({src, peak: M[file].peak, gain, maxDur});

const S = {
	popA: sfx(popAWav, 'soundza-pop-4.wav', 0.35),
	popB: sfx(popBWav, 'soundza-cartoon-pop.wav', 0.35),
	popC: sfx(popCWav, 'soundza-bubble-pop-ui-tap.wav', 0.35),
	chat: sfx(chatWav, 'soundza-soft-short-phone-chat-message.wav', 0.35),
	bell: sfx(bellWav, 'soundza-soft-bell-notification-1.wav', 0.45, 1.2),
	ding: sfx(dingWav, 'soundza-metal-ding-4.wav', 0.3),
	dull: sfx(dullWav, 'soundza-dull-impact-hit.wav', 0.45),
	key: sfx(keyWav, 'soundza-keyboard-keystroke-b.wav', 0.5),
	click: sfx(clickWav, 'soundza-soft-ui-button-click.wav', 0.5),
	shimmer: sfx(shimmerWav, 'soundza-glassy-shimmer.wav', 0.3, 1.2),
	air: sfx(airWav, 'soundza-soft-air-whoosh-2.wav', 0.3),
	thump: sfx(thumpWav, 'soundza-bright-thump-ui-tap.wav', 0.45),
};

/** role → sound: the style's placed roles first, then this video's story actions (shots.tsx `CUES`) */
export const SOUND: SoundBook = {
	pop: [S.popA, S.popB, S.popC],
	card: S.thump,
	phone: S.air,
	chat: S.chat,
	shimmer: S.shimmer,
	stamp: {...S.thump, gain: 0.6},
	check: S.ding,
	cross: S.dull,
	notice: S.chat,
	bell: S.bell,
	confetti: S.shimmer,
	// story actions
	key: S.key,
	tap: S.click,
	swoosh: S.air,
	scan: {...S.shimmer, gain: 0.22},
};
