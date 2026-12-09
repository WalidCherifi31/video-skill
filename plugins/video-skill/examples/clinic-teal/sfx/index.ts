// This video's sounds: chosen from the Soundza MCP (license: SOUNDZA-LICENSE.txt).
// manifest.json holds each file's Soundza id/page, its measured peak (tools/sfx_peaks.py) and, for
// files reused from the kinetic pilot's approved kit, `from_kit`.
// gain is linear against the VO at 1.0; the style's sfx.ts decides when each role plays and applies SFX_LEVEL.
import type {TSfx, TSoundBook} from '../../../styles/teal-noir/components/sfx';
import manifest from './manifest.json';

import whipAWav from './soundza-whoosh-swish-high-big-05.wav';
import whipBWav from './soundza-whoosh-swish-high-big-04.wav';
import slideAWav from './soundza-fast-swish-whoosh-1.wav';
import slideBWav from './soundza-metal-skimmer-whoosh.wav';
import flyWav from './soundza-space-swoosh.wav';
import scatterWav from './soundza-classic-double-whoosh.wav';
import wipeWav from './soundza-cinematic-whoosh.wav';
import glitchWav from './soundza-digital-glitch-transition.wav';
import zoomWav from './soundza-reverse-boom-whoosh.wav';
import impactWav from './soundza-cinematic-impact-sound.wav';
import thumpWav from './soundza-bright-thump-ui-tap.wav';
import shimmerWav from './soundza-glassy-shimmer.wav';
import woodWav from './soundza-wood-hit-1.wav';
import cardWav from './soundza-card-dealing-13.wav';
import tickWav from './soundza-button-tick.wav';
import clickWav from './soundza-soft-ui-button-click.wav';
import shutterWav from './soundza-canon-5d-shutter-click.wav';
import popAWav from './soundza-cartoon-pop.wav';
import popBWav from './soundza-pop-4.wav';
import tapWav from './soundza-bubble-pop-ui-tap.wav';
import dingWav from './soundza-metal-ding-4.wav';
import keyWav from './soundza-keyboard-keystroke-b.wav';
import chatWav from './soundza-soft-short-phone-chat-message.wav';

const M = manifest as Record<string, {peak: number}>;
const sfx = (src: string, file: string, gain: number, maxDur?: number, skip?: number): TSfx => ({src, peak: M[file].peak, gain, maxDur, skip});

export const S = {
	whipA: sfx(whipAWav, 'soundza-whoosh-swish-high-big-05.wav', 0.4),
	whipB: sfx(whipBWav, 'soundza-whoosh-swish-high-big-04.wav', 0.4),
	slideA: sfx(slideAWav, 'soundza-fast-swish-whoosh-1.wav', 0.45),
	slideB: sfx(slideBWav, 'soundza-metal-skimmer-whoosh.wav', 0.6),
	fly: sfx(flyWav, 'soundza-space-swoosh.wav', 0.45),
	scatter: sfx(scatterWav, 'soundza-classic-double-whoosh.wav', 0.6),
	wipe: sfx(wipeWav, 'soundza-cinematic-whoosh.wav', 0.6),
	glitch: sfx(glitchWav, 'soundza-digital-glitch-transition.wav', 0.6),
	zoom: sfx(zoomWav, 'soundza-reverse-boom-whoosh.wav', 0.5, undefined, 1.3),
	impact: sfx(impactWav, 'soundza-cinematic-impact-sound.wav', 0.7),
	thump: sfx(thumpWav, 'soundza-bright-thump-ui-tap.wav', 0.2),
	shimmer: sfx(shimmerWav, 'soundza-glassy-shimmer.wav', 0.4, 1.2),
	wood: sfx(woodWav, 'soundza-wood-hit-1.wav', 0.6),
	card: sfx(cardWav, 'soundza-card-dealing-13.wav', 0.8),
	tick: sfx(tickWav, 'soundza-button-tick.wav', 0.5),
	click: sfx(clickWav, 'soundza-soft-ui-button-click.wav', 0.35),
	shutter: sfx(shutterWav, 'soundza-canon-5d-shutter-click.wav', 0.35),
	popA: sfx(popAWav, 'soundza-cartoon-pop.wav', 0.3),
	popB: sfx(popBWav, 'soundza-pop-4.wav', 0.3),
	tap: sfx(tapWav, 'soundza-bubble-pop-ui-tap.wav', 0.42),
	ding: sfx(dingWav, 'soundza-metal-ding-4.wav', 0.28),
	key: sfx(keyWav, 'soundza-keyboard-keystroke-b.wav', 0.7),
	chat: sfx(chatWav, 'soundza-soft-short-phone-chat-message.wav', 0.42),
};

/** Sound book (style.md §11): role → sound. A list rotates. */
export const SOUND: TSoundBook = {
	'cut.whip': [S.whipA, S.whipB],
	'cut.slide': [S.slideA, S.slideB],
	'cut.fly': S.fly,
	'cut.scatter': S.scatter,
	'cut.tealWipe': S.wipe,
	'cut.mosaic': S.glitch,
	'cut.zoom': S.zoom,
	'obj.drop': S.thump,
	'end.whoosh': S.slideA,
	'end.hit': S.impact,
	light: S.shimmer,
	clap: S.wood,
	snap: S.card,
	tick: S.tick,
	click: S.click,
	drop: S.thump,
	layers: S.fly,
	shutter: S.shutter,
	pop: [S.popA, S.popB],
	tap: S.tap,
	check: S.ding,
	key: S.key,
	send: S.chat,
	fly: S.fly,
};
