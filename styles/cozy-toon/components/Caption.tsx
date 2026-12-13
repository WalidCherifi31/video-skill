// Captions (style.md §5, user 2026-12-13: "use it as storytelling"): the story-telling caption.
// Every spoken word is shown, one at a time (a word under 0.16 s shares the screen with the next),
// white Cairo 900 with a round-joined ink outline; it swaps hard on its onset, lands at 1.11 × and settles in 5 frames.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FACE} from './fonts';
import {C} from './palette';

const FPS = 30;
const PAIR = 0.16;
const bare = (s: string) => s.replace(/[.,!?؟،؛:«»"“”…]/g, '');

export type Word = {text: string; t: number};
export type Cap = {text: string; at: number};

/** words (seconds) → caption track (frames). `firsts` = word index → frame, for the first word of a shot (1 frame after its cut). */
export const captionTrack = (words: Word[], firsts: Map<number, number> = new Map()): Cap[] => {
	const out: Cap[] = [];
	for (let i = 0; i < words.length; i++) {
		const at = firsts.get(i) ?? Math.round(words[i].t * FPS);
		const pair = i + 1 < words.length && words[i + 1].t - words[i].t < PAIR && !firsts.has(i + 1);
		out.push({text: pair ? `${bare(words[i].text)} ${bare(words[i + 1].text)}` : bare(words[i].text), at});
		if (pair) i++;
	}
	return out;
};

export const WordCaption: React.FC<{caps: Cap[]; frame: number; y: number; size?: number; maxW?: number; rtl?: boolean}> = ({caps, frame, y, size = 74, maxW = 860, rtl = true}) => {
	const w = [...caps].reverse().find((x) => frame >= x.at);
	if (!w) return null;
	const s = interpolate(frame - w.at, [0, 5], [1.11, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
	// SVG text: its stroke has round joins (CSS text-stroke leaves spikes on Arabic letters). Too wide → shrink to fit.
	return (
		<svg width="100%" height={size * 3} style={{position: 'absolute', left: 0, top: y - size * 1.5, overflow: 'visible', transform: `scale(${s})`, filter: 'drop-shadow(0 5px 3px rgba(0,0,0,.35))'}}>
			<text
				x="50%" y={size * 1.5} dy="0.3em" textAnchor="middle" direction={rtl ? 'rtl' : 'ltr'}
				fontFamily={FACE} fontWeight={900} fontSize={size} fill="#fff" stroke={C.ink} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke"
				textLength={w.text.length * size * 0.55 > maxW ? maxW : undefined} lengthAdjust="spacingAndGlyphs"
			>
				{w.text}
			</text>
		</svg>
	);
};
