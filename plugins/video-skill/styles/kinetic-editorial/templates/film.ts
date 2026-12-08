// __TITLE__ in the Kinetic Editorial style.
// The scenes come from the storyboard's scene specs (storyboard.md → `## Scene specs`), turned into
// scenes.gen.json by `node styles/kinetic-editorial/tools/specs.mjs videos/__SLUG__`. Never retype
// scenes here: change the specs and run the tool again (DECISIONS.md: the specs are the contract).
import type {KFilm} from '../../styles/kinetic-editorial/components/KineticFilm';
import type {KSoundBook} from '../../styles/kinetic-editorial/components/sfx';
import {fromSpecs} from '../../styles/kinetic-editorial/components/specs';
import {defineVideo} from '../../src/contract';
import track from './timing/captions.json';
import spec from './scenes.gen.json';
import vo from './__VO_FILE__';
// BRAND: import {__MARK__} from '../../brands/__BRAND__/Logo';
// SOUND (after the sound stage): import {S} from './sfx';
// ICONS (only for subjects the code library lacks, style.md §6): import tooth from './icons/icons8-tooth-<id>.png';

const icons: Record<string, string> = {
	// 'icons8-tooth-<id>.png': tooth,
};

// Sound book (style.md §11): role → this video's sounds (sfx/index.ts). Empty until the sound stage.
const sound: KSoundBook | undefined = undefined;

const {durationSec, scenes} = fromSpecs(spec as Parameters<typeof fromSpecs>[0], icons);

export const film: KFilm = {
	id: '__ID__',
	durationSec,
	dir: '__DIR__',
	voiceOver: vo,
	words: track.words,
	scenes,
	// brand: {Mark: __MARK__},
	sound,
};

export default defineVideo({style: 'kinetic-editorial', film, formats: ['__FORMAT__']});
