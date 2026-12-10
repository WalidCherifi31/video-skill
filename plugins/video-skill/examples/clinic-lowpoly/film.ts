// «The message at 11 pm» in the Low-poly Diorama style: the style's approved pilot (2026-12-10/11).
// The shots come from the storyboard's scene specs (storyboard.md → `## Scene specs`, style.md §15),
// turned into scenes.gen.json by `node styles/lowpoly-diorama/tools/specs.mjs videos/2026-12-10-clinic-night-message`.
// Never retype shots here: change the specs and run the tool again (DECISIONS.md: the specs are the contract).
// (The pilot was first built by hand in shots.tsx, kept as shots.tsx.bak; the specs render the same frames.)
import type {LFilm} from '../../styles/lowpoly-diorama/components/LowpolyFilm';
import type {LSoundBook} from '../../styles/lowpoly-diorama/components/sfx';
import {fromSpecs, FilmSpec} from '../../styles/lowpoly-diorama/components/specs';
import {defineVideo} from '../../src/contract';
import spec from './scenes.gen.json';
import vo from './vo.mp3';
import {DENTAL_CLINIC} from '../../brands/dental-clinic/Logo';
import {SOUND} from './sfx';

// Sound book (style.md §11): role → this video's sounds (sfx/index.ts).
const sound: LSoundBook | undefined = SOUND;

const {durationSec, words, tones, shots, cues} = fromSpecs(spec as unknown as FilmSpec);

export const film: LFilm = {
	id: 'ClinicNight',
	durationSec,
	dir: 'rtl',
	words,
	tones,
	shots,
	brand: {name: 'Dental Clinic', Mark: DENTAL_CLINIC.Mark},
	vo,
	sound,
	cues,
};

// sound stems for the level and sync checks (render with --codec=wav): sfx = SFX alone, vo = voice alone
export default defineVideo({
	style: 'lowpoly-diorama',
	film,
	variants: {
		sfx: {film: {...film, vo: undefined}, format: 'vertical'},
		vo: {film: {...film, sound: undefined}, format: 'vertical'},
	},
});

// keyframes for approval (frames at 30 fps; storyboard K1–K5)
export const KEYFRAMES = {K1: 84, K2: 255, K3: 870, K4: 1062, K5: 1660};
