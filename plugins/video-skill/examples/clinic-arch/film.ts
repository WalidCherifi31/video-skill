// «ما طلعت بالجواب»: the mint-arch pilot. Pictures in shots.tsx (storyboard v1), words in timing/captions.json.
import {defineVideo} from '../../src/contract';
import type {MFilm} from '../../styles/mint-arch/index';
import captions from './timing/captions.json';
import {CHAPTERS, CUES, HEADS, SCENES} from './shots';
import {SOUND} from './sfx';
import vo from './vo.mp3';

export const film: MFilm = {id: 'NotInTheAnswer', durationSec: 82.6, words: captions.words, heads: HEADS, scenes: SCENES, chapters: CHAPTERS, vo, sound: SOUND, cues: CUES};

export default defineVideo({
	style: 'mint-arch', film, formats: ['vertical', 'horizontal'],
	// sound stems for checks (§11): effects alone, voice alone
	variants: {sfx: {film: {...film, mix: 'sfx'}, format: 'vertical'}, vo: {film: {...film, mix: 'vo'}, format: 'vertical'}},
});
