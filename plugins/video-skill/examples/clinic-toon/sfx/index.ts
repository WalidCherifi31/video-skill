// This video's sounds: chosen from Soundza (license: SOUNDZA-LICENSE.txt). manifest.json holds each file's
// Soundza id / page, AI tag, its measured peak (tools/sfx_peaks.py) and, for files reused from an earlier
// approved kit, `from_kit`. gain is linear against the VO at 1.0, before the style's SFX_LEVEL (0.25);
// the style's sfx.ts decides when the film's own roles play (pops, cards, ✓, strikes, poofs, dissolves).
import type {SoundBook, SSfx} from '../../../styles/cozy-toon/components/sfx';
import manifest from './manifest.json';

import popAWav from './soundza-pop-4.wav';
import popBWav from './soundza-cartoon-pop.wav';
import popCWav from './soundza-bubble-pop-ui-tap.wav';
import chatWav from './soundza-soft-short-phone-chat-message.wav';
import bellWav from './soundza-soft-bell-notification-1.wav';
import dingWav from './soundza-metal-ding-4.wav';
import dullWav from './soundza-dull-impact-hit.wav';
import buzzWav from './soundza-phone-short-buzz.wav';
import pageWav from './soundza-page-flip-2.wav';
import cardWav from './soundza-card-dealing-13.wav';
import tickWav from './soundza-clock-tick-01.wav';
import keyWav from './soundza-keyboard-keystroke-b.wav';
import clickWav from './soundza-soft-ui-button-click.wav';
import coinWav from './soundza-coin-drop-metal-box.wav';
import shimmerWav from './soundza-glassy-shimmer.wav';
import whooshWav from './soundza-soft-low-whoosh-transition-smooth.wav';
import airWav from './soundza-soft-air-whoosh-2.wav';
import thumpWav from './soundza-bright-thump-ui-tap.wav';
import puffWav from './soundza-puff-of-smoke.wav';
import zipWav from './soundza-cartoon-quick-zip.wav';

const M = manifest as Record<string, {peak: number}>;
const sfx = (src: string, file: string, gain: number, maxDur?: number): SSfx => ({src, peak: M[file].peak, gain, maxDur});

const S = {
	popA: sfx(popAWav, 'soundza-pop-4.wav', 0.35),
	popB: sfx(popBWav, 'soundza-cartoon-pop.wav', 0.35),
	popC: sfx(popCWav, 'soundza-bubble-pop-ui-tap.wav', 0.35),
	chat: sfx(chatWav, 'soundza-soft-short-phone-chat-message.wav', 0.35),
	bell: sfx(bellWav, 'soundza-soft-bell-notification-1.wav', 0.45, 1.2),
	ding: sfx(dingWav, 'soundza-metal-ding-4.wav', 0.4),
	dull: sfx(dullWav, 'soundza-dull-impact-hit.wav', 0.45),
	buzz: sfx(buzzWav, 'soundza-phone-short-buzz.wav', 0.55),
	page: sfx(pageWav, 'soundza-page-flip-2.wav', 0.7),
	card: sfx(cardWav, 'soundza-card-dealing-13.wav', 0.6),
	tick: sfx(tickWav, 'soundza-clock-tick-01.wav', 0.7, 0.25),
	key: sfx(keyWav, 'soundza-keyboard-keystroke-b.wav', 0.55),
	click: sfx(clickWav, 'soundza-soft-ui-button-click.wav', 0.5),
	coin: sfx(coinWav, 'soundza-coin-drop-metal-box.wav', 0.4),
	shimmer: sfx(shimmerWav, 'soundza-glassy-shimmer.wav', 0.35, 1.2),
	whoosh: sfx(whooshWav, 'soundza-soft-low-whoosh-transition-smooth.wav', 0.4),
	air: sfx(airWav, 'soundza-soft-air-whoosh-2.wav', 0.3),
	thump: sfx(thumpWav, 'soundza-bright-thump-ui-tap.wav', 0.45),
	puff: sfx(puffWav, 'soundza-puff-of-smoke.wav', 0.55),
	zip: sfx(zipWav, 'soundza-cartoon-quick-zip.wav', 0.5),
};

/** role → sound. The style's roles first (placed by sfx.ts), then this video's story actions (shots.tsx `CUES`). */
export const SOUND: SoundBook = {
	dissolve: S.whoosh,
	pop: [S.popA, S.popB, S.popC],
	'pop.check': S.ding,
	'pop.dm': S.chat,
	'pop.okchat': S.chat,
	'pop.bell': S.bell,
	'pop.missed': S.buzz,
	'pop.calendar': {...S.page, gain: 0.55},
	'pop.envelope': S.card,
	'pop.coin': S.coin,
	price: S.coin,
	card: S.thump,
	check: {...S.ding, gain: 0.3},
	cross: S.dull,
	poof: S.puff,
	// story actions
	tap: S.click,
	key: S.key,
	tick: S.tick,
	page: S.page,
	swoosh: S.air,
	zip: S.zip,
	shimmer: S.shimmer,
	stamp: S.thump,
};
