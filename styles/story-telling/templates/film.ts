// __TITLE__ in the Story Telling style. The pictures are in shots.tsx (written by hand from the approved
// storyboard table, style.md §15), the words in timing/captions.json (tools/timing.sh + timing-fine.py, §9).
import {defineVideo} from '../../src/contract';
import type {SFilm} from '../../styles/story-telling/index';
import captions from './timing/captions.json';
import {cues, SHOTS, world} from './shots';
import vo from './__VO_FILE__';
// SOUND (after the sound stage, style.md §11; the example's sfx/ kit is the model): import {SOUND} from './sfx';

const last = captions.words[captions.words.length - 1];

export const film: SFilm = {
	id: '__ID__',
	// the film ends ≈ 0.4 s after the last word, so it loops (§9)
	durationSec: Math.ceil((last.end + 0.4) * 30) / 30,
	words: captions.words,
	shots: SHOTS,
	world,
	vo,
	// sound: SOUND,
	cues: cues(captions.words),
};

// sound stems for the level and sync checks (render with --codec=wav): sfx = effects alone, vo = voice alone
export default defineVideo({
	style: 'story-telling',
	film,
	formats: ['__FORMAT__'],
	variants: {
		sfx: {film: {...film, vo: undefined}, format: '__FORMAT__'},
		vo: {film: {...film, sound: undefined}, format: '__FORMAT__'},
	},
});
