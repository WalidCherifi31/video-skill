// Full captions (style.md §5): every spoken word, synced to the voice-over.
// Words arrive in short chunks (at most 3 lines at one fixed size per format). Inside a chunk
// the words still to be spoken wait dimmed and light up on their onset; key words wear a
// marker highlight. Chunks never cross a card boundary.
import React from 'react';
import {interpolate} from 'remotion';
import {easeOutExpo} from './Type';
import {FONTS} from './tokens';
import {measure100} from './fonts';

export type CaptionWord = {text: string; t: number; end: number; key?: boolean};

const HARD_BREAK = /[.؟?!…]$/; // sentence end: always start a new chunk after it
const SOFT_BREAK = /[،,:]$/; // clause end: break here when the chunk already holds a few words

/** Greedy line fill: how many lines does this run of words take at this size and width? */
const lineCount = (words: string[], fontSize: number, maxWidth: number, ready: boolean) => {
	if (!ready) return 1;
	const space = measure100(' ', FONTS.arabic, 900) * (fontSize / 100);
	let lines = 1;
	let w = 0;
	for (const word of words) {
		const ww = measure100(word, FONTS.arabic, 900) * (fontSize / 100);
		if (w > 0 && w + space + ww > maxWidth) {
			lines++;
			w = ww;
		} else w += (w > 0 ? space : 0) + ww;
	}
	return lines;
};

/**
 * Split a card's words into caption chunks: first into phrases at sentence ends (and at
 * clause commas once a phrase holds a few words), then any phrase too long for `maxLines`
 * into the fewest EQUAL parts that fit, so no chunk is left with a lonely word.
 */
export const chunkWords = (words: CaptionWord[], fontSize: number, maxWidth: number, ready: boolean, maxLines = 3): CaptionWord[][] => {
	const phrases: CaptionWord[][] = [];
	let cur: CaptionWord[] = [];
	for (const w of words) {
		cur.push(w);
		if (HARD_BREAK.test(w.text) || (SOFT_BREAK.test(w.text) && cur.length >= 3)) {
			phrases.push(cur);
			cur = [];
		}
	}
	if (cur.length) phrases.push(cur);
	const fits = (c: CaptionWord[]) => lineCount(c.map((x) => x.text), fontSize, maxWidth, ready) <= maxLines;
	return phrases.flatMap((ph) => {
		for (let k = 1; k <= ph.length; k++) {
			const size = Math.ceil(ph.length / k);
			const parts = Array.from({length: Math.ceil(ph.length / size)}, (_, i) => ph.slice(i * size, (i + 1) * size));
			if (parts.every(fits)) return parts;
		}
		return ph.map((w) => [w]);
	});
};

/** Display form: drop the sentence dot and the ellipsis; keep ؟ ، and «» (they carry meaning). */
const show = (s: string) => s.replace(/[.…]+$/, '');

export const Caption: React.FC<{
	words: CaptionWord[];
	/** absolute time (seconds in the film) */
	time: number;
	fontSize: number;
	maxWidth: number;
	ready: boolean;
	color: string;
	keyBg: string;
	keyFg: string;
	dir: 'rtl' | 'ltr';
}> = ({words, time, fontSize, maxWidth, ready, color, keyBg, keyFg, dir}) => {
	if (!words.length) return null;
	const chunks = chunkWords(words, fontSize, maxWidth, ready);
	let ci = 0;
	chunks.forEach((c, i) => {
		if (time >= c[0].t - 0.06) ci = i;
	});
	const chunk = chunks[ci];
	const enter = interpolate(time, [chunk[0].t - 0.06, chunk[0].t + 0.2], [0, 1], {
		extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOutExpo,
	});
	return (
		<div
			key={ci}
			style={{
				direction: dir,
				display: 'flex',
				flexWrap: 'wrap',
				columnGap: '0.26em',
				rowGap: '0.08em',
				fontFamily: `'${FONTS.arabic}', '${FONTS.latin}'`,
				fontWeight: 900,
				fontSize,
				lineHeight: 1.3,
				letterSpacing: '-0.005em',
				maxWidth,
				transform: `translateY(${(1 - enter) * fontSize * 0.35}px)`,
				opacity: enter,
			}}
		>
			{chunk.map((w, i) => {
				const spoken = time >= w.t - 0.03;
				const lit = interpolate(time, [w.t - 0.03, w.t + 0.09], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
				return (
					<span
						key={i}
						style={{
							color: w.key && spoken ? keyFg : color,
							opacity: 0.3 + 0.7 * lit,
							background: w.key && spoken ? keyBg : 'transparent',
							borderRadius: fontSize * 0.18,
							padding: `0 ${fontSize * 0.12}px`,
							margin: `0 ${-fontSize * 0.12}px`,
						}}
					>
						{show(w.text)}
					</span>
				);
			})}
		</div>
	);
};
