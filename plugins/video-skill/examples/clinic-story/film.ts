// «The empty chair»: the story-telling pilot. The pictures are in shots.tsx (storyboard v2), the words in timing/captions.json.
import {defineVideo} from '../../src/contract';
import type {SFilm} from '../../styles/story-telling/index';
import captions from './timing/captions.json';
import {SOUND} from './sfx';
import {cues, SHOTS, world} from './shots';
import vo from './vo.mp3';

export const film: SFilm = {id: 'EmptyChair', durationSec: 91.45, words: captions.words, shots: SHOTS, world, vo, sound: SOUND, cues: cues(captions.words)};

// sound stems for the level and sync checks (render with --codec=wav): sfx = effects alone, vo = voice alone
export default defineVideo({
	style: 'story-telling',
	film,
	formats: ['vertical', 'horizontal'],
	variants: {
		sfx: {film: {...film, vo: undefined}, format: 'vertical'},
		vo: {film: {...film, sound: undefined}, format: 'vertical'},
	},
});
