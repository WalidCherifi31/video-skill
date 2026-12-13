// «راتب شهر واحد»: the cozy-toon pilot. The pictures are in shots.tsx (storyboard v1), the words in timing/captions.json.
import {defineVideo} from '../../src/contract';
import type {CFilm} from '../../styles/cozy-toon/index';
import captions from './timing/captions.json';
import {SOUND} from './sfx';
import {CUES, SHOTS} from './shots';
import vo from './vo.mp3';

export const film: CFilm = {id: 'OneMonthSalary', durationSec: 87.41, words: captions.words, shots: SHOTS, vo, sound: SOUND, cues: CUES};

export default defineVideo({style: 'cozy-toon', film, formats: ['vertical', 'horizontal'],
	variants: {
		sfx: {film: {...film, vo: undefined}, format: 'vertical'},
		vo: {film: {...film, sound: undefined}, format: 'vertical'},
	},
});
