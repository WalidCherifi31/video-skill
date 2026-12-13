// __TITLE__ in the Cozy Toon style. The pictures are in shots.tsx (written by hand from the approved storyboard
// table, style.md §15), the words in timing/captions.json (tools/timing.sh + story-telling's timing-fine.py, §9).
import {defineVideo} from '../../src/contract';
import type {CFilm} from '../../styles/cozy-toon/index';
import captions from './timing/captions.json';
import {CUES, SHOTS} from './shots';
import vo from './__VO_FILE__';
// SOUND (after the sound stage, style.md §11; the example's sfx/ kit is the model): import {SOUND} from './sfx';

const last = captions.words[captions.words.length - 1] as {t: number; end?: number};

export const film: CFilm = {
	id: '__ID__',
	durationSec: Math.ceil(((last.end ?? last.t) + 0.6) * 30) / 30, // set it to the VO's length (ffprobe)
	words: captions.words,
	shots: SHOTS,
	vo,
	// sound: SOUND,
	cues: CUES,
};

// sound stems for the level and sync checks (render with --codec=wav): sfx = effects alone, vo = voice alone
export default defineVideo({
	style: 'cozy-toon',
	film,
	formats: ['__FORMAT__'],
	variants: {
		sfx: {film: {...film, vo: undefined}, format: '__FORMAT__'},
		vo: {film: {...film, sound: undefined}, format: '__FORMAT__'},
	},
});
