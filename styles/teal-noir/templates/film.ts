// __TITLE__ in the Teal Noir style.
// The scenes come from the storyboard's scene specs (storyboard.md → `## Scene specs`, style.md §15),
// turned into scenes.gen.json by `node styles/teal-noir/tools/specs.mjs videos/__SLUG__`. Never retype
// scenes here: change the specs and run the tool again (DECISIONS.md: the specs are the contract).
import type {TFilm} from '../../styles/teal-noir/components/TealFilm';
import type {TSoundBook} from '../../styles/teal-noir/components/sfx';
import {fromSpecs} from '../../styles/teal-noir/components/specs';
import {defineVideo} from '../../src/contract';
import track from './timing/captions.json';
import spec from './scenes.gen.json';
import vo from './__VO_FILE__';
// BRAND: import {__MARK__} from '../../brands/__BRAND__/Logo';
// SOUND (after the sound stage; style.md §11: copy the pilot's sfx/ kit): import {SOUND} from './sfx';

// Sound book (style.md §11): role → this video's sounds (sfx/index.ts). Empty until the sound stage.
const sound: TSoundBook | undefined = undefined;

const {durationSec, scenes} = fromSpecs(spec);

export const film: TFilm = {
	id: '__ID__',
	durationSec,
	dir: '__DIR__',
	voiceOver: vo,
	words: track.words,
	scenes,
	// brand: __MARK__,
	sound,
};

// sound stems for the level and sync checks (render with --codec=wav): sfx = SFX alone, vo = voice alone
export default defineVideo({
	style: 'teal-noir',
	film,
	formats: ['__FORMAT__'],
	variants: {
		sfx: {film: {...film, voiceOver: undefined}, format: '__FORMAT__'},
		vo: {film: {...film, sound: undefined}, format: '__FORMAT__'},
	},
});
