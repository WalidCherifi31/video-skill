// This video's sounds: chosen from the Soundza MCP (license: SOUNDZA-LICENSE.txt).
// manifest.json holds each file's Soundza id/page and its measured peak (tools/sfx_peaks.py).
// gain is linear against the VO at 1.0; the style's sfx.ts decides when each role plays.
import type {KSfx} from '../../../styles/kinetic-editorial/components/sfx';
import manifest from './manifest.json';

import zoomWav from './soundza-fast-swish-whoosh-1.wav';
import swishAWav from './soundza-whoosh-swish-high-big-05.wav';
import swishBWav from './soundza-whoosh-swish-high-big-04.wav';
import thudWav from './soundza-thud-impact.wav';
import thumpWav from './soundza-bright-thump-ui-tap.wav';
import popAWav from './soundza-cartoon-pop.wav';
import popBWav from './soundza-pop-4.wav';
import tickWav from './soundza-button-tick.wav';
import dingWav from './soundza-metal-ding-4.wav';
import hitWav from './soundza-wood-hit-1.wav';
import keyWav from './soundza-keyboard-keystroke-b.wav';
import markerWav from './soundza-marker-pen-scribbling-two.wav';
import bellWav from './soundza-soft-bell-notification-1.wav';
import chatWav from './soundza-soft-short-phone-chat-message.wav';
import tapWav from './soundza-bubble-pop-ui-tap.wav';
import shimmerWav from './soundza-glassy-shimmer.wav';
import ringWav from './soundza-rotary-phone-ring.wav';
import swooshWav from './soundza-space-swoosh.wav';
import clickWav from './soundza-soft-ui-button-click.wav';

const M = manifest as Record<string, {peak: number}>;
const sfx = (src: string, file: string, gain: number, maxDur?: number): KSfx => ({src, peak: M[file].peak, gain, maxDur});

export const S = {
	zoom: sfx(zoomWav, 'soundza-fast-swish-whoosh-1.wav', 0.36),
	swishA: sfx(swishAWav, 'soundza-whoosh-swish-high-big-05.wav', 0.31),
	swishB: sfx(swishBWav, 'soundza-whoosh-swish-high-big-04.wav', 0.31),
	thud: sfx(thudWav, 'soundza-thud-impact.wav', 0.6),
	thump: sfx(thumpWav, 'soundza-bright-thump-ui-tap.wav', 0.15),
	popA: sfx(popAWav, 'soundza-cartoon-pop.wav', 0.29),
	popB: sfx(popBWav, 'soundza-pop-4.wav', 0.29),
	tick: sfx(tickWav, 'soundza-button-tick.wav', 0.52),
	ding: sfx(dingWav, 'soundza-metal-ding-4.wav', 0.26),
	hit: sfx(hitWav, 'soundza-wood-hit-1.wav', 0.52),
	key: sfx(keyWav, 'soundza-keyboard-keystroke-b.wav', 0.72),
	marker: sfx(markerWav, 'soundza-marker-pen-scribbling-two.wav', 0.23, 0.38),
	bell: sfx(bellWav, 'soundza-soft-bell-notification-1.wav', 0.23, 1.2),
	chat: sfx(chatWav, 'soundza-soft-short-phone-chat-message.wav', 0.42),
	tap: sfx(tapWav, 'soundza-bubble-pop-ui-tap.wav', 0.42),
	shimmer: sfx(shimmerWav, 'soundza-glassy-shimmer.wav', 0.39, 1.2),
	ring: sfx(ringWav, 'soundza-rotary-phone-ring.wav', 0.4, 1.2),
	swoosh: sfx(swooshWav, 'soundza-space-swoosh.wav', 0.29),
	click: sfx(clickWav, 'soundza-soft-ui-button-click.wav', 0.29),
};
