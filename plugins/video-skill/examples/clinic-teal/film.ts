// Cinematic clinic website, teal-noir pilot (storyboard.md v1, approved 2026-12-09).
// Keyframes, motion v01 and sound v02 approved. Since style 0.7.0 the scenes come from the storyboard's
// scene specs (`## Scene specs` → `node styles/teal-noir/tools/specs.mjs videos/2026-12-09-clinic-cinematic-site`
// → scenes.gen.json); the hand-written scenes they replace are kept in film-handwritten.ts.bak (0 differences).
import type {TFilm} from '../../styles/teal-noir/components/TealFilm';
import {fromSpecs} from '../../styles/teal-noir/components/specs';
import {DENTAL_CLINIC} from '../../brands/dental-clinic/Logo';
import vo from './vo.mp3';
import track from './timing/captions.json';
import spec from './scenes.gen.json';
import {defineVideo} from '../../src/contract';
import {SOUND} from './sfx';

const {durationSec, scenes} = fromSpecs(spec);

export const film: TFilm = {
	id: 'ClinicCinematic',
	durationSec,
	dir: 'rtl',
	voiceOver: vo,
	words: track.words,
	scenes,
	brand: DENTAL_CLINIC,
	// sound (style.md §11): SFX only, from Soundza (sfx/manifest.json)
	sound: SOUND,
};

/** Keyframe frames (30 fps): a moment after each K scene's action, before the next scene. */
export const KEYFRAMES = {K1: 99, K2: 492, K3: 615, K4: 879, K5: 1117};

// sound stems for the level and sync checks (render with --codec=wav):
// sfx = SFX alone, vo = voice alone
export default defineVideo({
	style: 'teal-noir',
	film,
	formats: ['vertical', 'horizontal'],
	variants: {
		sfx: {film: {...film, voiceOver: undefined}, format: 'vertical'},
		vo: {film: {...film, sound: undefined}, format: 'vertical'},
	},
});
