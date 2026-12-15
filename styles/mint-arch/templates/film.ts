// __TITLE__ in the Mint Arch style. The pictures are in shots.tsx (written by hand from the approved storyboard
// table, style.md §15), the words in timing/captions.json (tools/timing.sh + story-telling's timing-fine.py, §9).
import {defineVideo} from '../../src/contract';
import type {MFilm} from '../../styles/mint-arch/index';
import captions from './timing/captions.json';
import {CHAPTERS, CUES, HEADS, SCENES} from './shots';
import vo from './__VO_FILE__';
// SOUND (after the sound stage, style.md §11; the example's sfx/ kit is the model): import {SOUND} from './sfx';

const last = captions.words[captions.words.length - 1] as {t: number; end?: number};

export const film: MFilm = {
	id: '__ID__',
	durationSec: Math.ceil(((last.end ?? last.t) + 0.6) * 30) / 30, // set it to the VO's length (ffprobe)
	words: captions.words,
	heads: HEADS,
	scenes: SCENES,
	chapters: CHAPTERS,
	vo,
	// sound: SOUND,
	cues: CUES,
};

export default defineVideo({
	style: 'mint-arch',
	film,
	formats: ['__FORMAT__'],
	// sound stems for the level and sync checks (render with --codec=wav): sfx = effects alone, vo = voice alone
	variants: {sfx: {film: {...film, mix: 'sfx'}, format: '__FORMAT__'}, vo: {film: {...film, mix: 'vo'}, format: '__FORMAT__'}},
});
