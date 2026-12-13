// This video's sounds: chosen from the Soundza MCP (license: SOUNDZA-LICENSE.txt). manifest.json holds each
// file's Soundza id / page, AI tag, its measured peak (tools/sfx_peaks.py) and, for files reused from an
// earlier approved kit, `from_kit`. gain is linear against the VO at 1.0; the style's sfx.ts decides when
// the film's own roles play (flash cuts, labels, badges, glyphs) and applies SFX_LEVEL.
import type {SoundBook, SSfx} from '../../../styles/story-telling/components/sfx';
import manifest from './manifest.json';

import whooshWav from './soundza-soft-low-whoosh-transition-smooth.wav';
import airWav from './soundza-soft-air-whoosh-2.wav';
import thumpWav from './soundza-bright-thump-ui-tap.wav';
import dingWav from './soundza-metal-ding-4.wav';
import dullWav from './soundza-dull-impact-hit.wav';
import popAWav from './soundza-pop-4.wav';
import popBWav from './soundza-cartoon-pop.wav';
import chatWav from './soundza-soft-short-phone-chat-message.wav';
import buzzWav from './soundza-phone-short-buzz.wav';
import pageWav from './soundza-page-flip-2.wav';
import cardWav from './soundza-card-dealing-13.wav';
import tickWav from './soundza-clock-tick-01.wav';
import bellWav from './soundza-soft-bell-notification-1.wav';
import clickWav from './soundza-soft-ui-button-click.wav';
import keyWav from './soundza-keyboard-keystroke-b.wav';
import scribbleWav from './soundza-marker-pen-scribbling-two.wav';
import woodWav from './soundza-wood-hit-1.wav';
import thudWav from './soundza-thud-impact.wav';
import shimmerWav from './soundza-glassy-shimmer.wav';
import bookWav from './soundza-book-drop.wav';
import beepWav from './soundza-terminal-2.wav';
import phoneDownWav from './soundza-iphone-dropping-on-wood.wav';

const M = manifest as Record<string, {peak: number}>;
const sfx = (src: string, file: string, gain: number, maxDur?: number, skip?: number): SSfx => ({src, peak: M[file].peak, gain, maxDur, skip});

const S = {
	whoosh: sfx(whooshWav, 'soundza-soft-low-whoosh-transition-smooth.wav', 0.45),
	air: sfx(airWav, 'soundza-soft-air-whoosh-2.wav', 0.45),
	thump: sfx(thumpWav, 'soundza-bright-thump-ui-tap.wav', 0.3),
	ding: sfx(dingWav, 'soundza-metal-ding-4.wav', 0.45),
	dull: sfx(dullWav, 'soundza-dull-impact-hit.wav', 0.5),
	popA: sfx(popAWav, 'soundza-pop-4.wav', 0.3),
	popB: sfx(popBWav, 'soundza-cartoon-pop.wav', 0.3),
	chat: sfx(chatWav, 'soundza-soft-short-phone-chat-message.wav', 0.35),
	buzz: sfx(buzzWav, 'soundza-phone-short-buzz.wav', 0.6),
	page: sfx(pageWav, 'soundza-page-flip-2.wav', 0.9),
	card: sfx(cardWav, 'soundza-card-dealing-13.wav', 0.7),
	tick: sfx(tickWav, 'soundza-clock-tick-01.wav', 0.8, 0.25),
	bell: sfx(bellWav, 'soundza-soft-bell-notification-1.wav', 0.4, 1.2),
	click: sfx(clickWav, 'soundza-soft-ui-button-click.wav', 0.55),
	key: sfx(keyWav, 'soundza-keyboard-keystroke-b.wav', 0.6),
	scribble: sfx(scribbleWav, 'soundza-marker-pen-scribbling-two.wav', 0.6, 0.6),
	wood: sfx(woodWav, 'soundza-wood-hit-1.wav', 0.6),
	thud: sfx(thudWav, 'soundza-thud-impact.wav', 0.8),
	shimmer: sfx(shimmerWav, 'soundza-glassy-shimmer.wav', 0.4, 1.2),
	book: sfx(bookWav, 'soundza-book-drop.wav', 0.33),
	beep: sfx(beepWav, 'soundza-terminal-2.wav', 0.35),
	phoneDown: sfx(phoneDownWav, 'soundza-iphone-dropping-on-wood.wav', 0.6),
};

/** The film's own grammar (style.md §11): these fire about 100 times in 91 s, so their level decides how busy the film sounds. */
const GRAMMAR: SoundBook = {
	// gain is linear against the voice before SFX_LEVEL (0.25): 1.0 ≈ 12 dB under the voice, 0.4 ≈ 20 dB under
	'cut.flash': {...S.whoosh, gain: 0.45}, // the reference: a very quiet low whoosh, ≈ 20 dB under the voice
	label: {...S.thump, gain: 0.3}, // pops on a spoken word: kept small
	'badge.ok': {...S.ding, gain: 0.45}, // the shot's verdict may stand out a little
	'badge.no': {...S.dull, gain: 0.5},
	glyph: [{...S.popA, gain: 0.3}, {...S.popB, gain: 0.3}],
};

/** role → sound. Story-action roles are this video's, listed in shots.tsx `CUES`. */
export const SOUND: SoundBook = {
	...GRAMMAR,
	swoosh: S.air,
	pop: [S.popA, S.popB],
	chat: S.chat,
	buzz: S.buzz,
	page: S.page,
	card: S.card,
	tick: S.tick,
	bell: S.bell,
	click: S.click,
	key: S.key,
	scribble: S.scribble,
	wood: S.wood,
	thud: S.thud,
	rise: S.thump,
	shimmer: S.shimmer,
	files: S.book,
	beep: S.beep,
	'phone.down': S.phoneDown,
};
