// This video's sounds: chosen from the Soundza MCP (license: SOUNDZA-LICENSE.txt). manifest.json holds each
// file's Soundza id / page, AI tag, its measured peak (tools/sfx_peaks.py) and, for files reused from an
// earlier approved kit, `from_kit`. gain is linear against the VO at 1.0; the style's sfx.ts decides when
// each role plays and applies SFX_LEVEL.
import type {LSfx, LSoundBook} from '../../../styles/lowpoly-diorama/components/sfx';
import manifest from './manifest.json';

import flyWav from './soundza-space-swoosh.wav';
import dissolveWav from './soundza-soft-low-whoosh-transition-smooth.wav';
import splitWav from './soundza-fast-swish-whoosh-1.wav';
import airWav from './soundza-soft-air-whoosh-2.wav';
import chatWav from './soundza-soft-short-phone-chat-message.wav';
import bellWav from './soundza-soft-bell-notification-1.wav';
import thumpWav from './soundza-bright-thump-ui-tap.wav';
import popAWav from './soundza-pop-4.wav';
import popBWav from './soundza-cartoon-pop.wav';
import bubbleWav from './soundza-bubble-pop-ui-tap.wav';
import clickWav from './soundza-soft-ui-button-click.wav';
import dingWav from './soundza-metal-ding-4.wav';
import cardWav from './soundza-card-dealing-13.wav';
import shimmerWav from './soundza-glassy-shimmer.wav';
import glassWav from './soundza-glass-breaking.wav';
import pageWav from './soundza-page-flip-2.wav';
import buzzWav from './soundza-phone-short-buzz.wav';
import tickWav from './soundza-clock-tick-01.wav';

const M = manifest as Record<string, {peak: number}>;
const sfx = (src: string, file: string, gain: number, maxDur?: number, skip?: number): LSfx => ({src, peak: M[file].peak, gain, maxDur, skip});

const S = {
	fly: sfx(flyWav, 'soundza-space-swoosh.wav', 0.6),
	dissolve: sfx(dissolveWav, 'soundza-soft-low-whoosh-transition-smooth.wav', 0.45),
	split: sfx(splitWav, 'soundza-fast-swish-whoosh-1.wav', 0.65),
	air: sfx(airWav, 'soundza-soft-air-whoosh-2.wav', 0.45),
	chat: sfx(chatWav, 'soundza-soft-short-phone-chat-message.wav', 0.3),
	bell: sfx(bellWav, 'soundza-soft-bell-notification-1.wav', 0.35, 1.2),
	thump: sfx(thumpWav, 'soundza-bright-thump-ui-tap.wav', 0.3),
	popA: sfx(popAWav, 'soundza-pop-4.wav', 0.3),
	popB: sfx(popBWav, 'soundza-cartoon-pop.wav', 0.3),
	bubble: sfx(bubbleWav, 'soundza-bubble-pop-ui-tap.wav', 0.42),
	click: sfx(clickWav, 'soundza-soft-ui-button-click.wav', 0.6),
	ding: sfx(dingWav, 'soundza-metal-ding-4.wav', 0.45),
	card: sfx(cardWav, 'soundza-card-dealing-13.wav', 0.7),
	shimmer: sfx(shimmerWav, 'soundza-glassy-shimmer.wav', 0.4, 1.2),
	glass: sfx(glassWav, 'soundza-glass-breaking.wav', 0.75),
	page: sfx(pageWav, 'soundza-page-flip-2.wav', 0.9),
	buzz: sfx(buzzWav, 'soundza-phone-short-buzz.wav', 0.6),
	tick: sfx(tickWav, 'soundza-clock-tick-01.wav', 0.8, 0.25),
};

/** role → sound (style.md §11 roles; story-action roles are this video's, listed in shots.tsx `cues`) */
export const SOUND: LSoundBook = {
	'cut.fly': S.fly,
	'cut.dissolve': S.dissolve,
	'cut.split': S.split,
	'cut.white': S.air,
	'card.chat': S.chat,
	'card.bell': S.bell,
	'end.glow': S.shimmer,
	buzz: S.buzz,
	tag: S.thump,
	badge: S.popA,
	bubble: [S.popA, S.popB],
	reply: S.chat,
	swoosh: S.air,
	tap: S.click,
	check: S.ding,
	lamp: S.click,
	sign: S.card,
	tick: S.tick,
	page: S.page,
	rise: S.thump,
	shatter: S.glass,
};
