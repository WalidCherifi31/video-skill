// __TITLE__ in the Low-poly Diorama style.
// The shots come from the storyboard's scene specs (storyboard.md → `## Scene specs`, style.md §15),
// turned into scenes.gen.json by `node styles/lowpoly-diorama/tools/specs.mjs videos/__SLUG__`. Never retype
// shots here: change the specs and run the tool again (DECISIONS.md: the specs are the contract).
import type {LFilm} from '../../styles/lowpoly-diorama/components/LowpolyFilm';
import type {LSoundBook} from '../../styles/lowpoly-diorama/components/sfx';
import {fromSpecs, FilmSpec} from '../../styles/lowpoly-diorama/components/specs';
import {defineVideo} from '../../src/contract';
import spec from './scenes.gen.json';
import vo from './__VO_FILE__';
// BRAND: import {__MARK__} from '../../brands/__BRAND__/Logo';
// SOUND (after the sound stage; style.md §11: copy the pilot's sfx/ kit): import {SOUND} from './sfx';

// Sound book (style.md §11): role → this video's sounds (sfx/index.ts). Empty until the sound stage.
const sound: LSoundBook | undefined = undefined;

const {durationSec, words, tones, shots, cues} = fromSpecs(spec as unknown as FilmSpec);

export const film: LFilm = {
	id: '__ID__',
	durationSec,
	dir: '__DIR__',
	words,
	tones,
	shots,
	// brand: {name: '<Brand name>', Mark: __MARK__.Mark},
	brand: {name: '__TITLE__', Mark: () => null},
	vo,
	sound,
	cues,
};

// sound stems for the level and sync checks (render with --codec=wav): sfx = SFX alone, vo = voice alone
export default defineVideo({
	style: 'lowpoly-diorama',
	film,
	formats: ['__FORMAT__'],
	variants: {
		sfx: {film: {...film, vo: undefined}, format: '__FORMAT__'},
		vo: {film: {...film, sound: undefined}, format: '__FORMAT__'},
	},
});
