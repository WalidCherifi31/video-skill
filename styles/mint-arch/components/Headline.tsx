// The stacked headline (style.md §4–§5): the caption track. A video writes its headlines in the storyboard's notation:
//   'وعيادتك / **ما طلعت بالجواب.** (B)'   « / » = next line, **…** = green key words, (B) = big line.
// Headlines consume the word track in order; parseHeads() checks that every word is used once, in order.
// Each word appears on its onset: a ≈ 30 % ghost blurred 12 px that sharpens in 5 frames (§5). The layout of the
// whole headline is fixed from its first frame (words not yet heard are invisible, so nothing reflows).
import React from 'react';
import {interpolate} from 'remotion';
import {FACE} from './fonts';
import {C} from './palette';

export type Word = {i: number; text: string; t: number; end?: number};
export type HWord = {i: number; text: string; key: boolean};
export type HLine = {big: boolean; words: HWord[]};
export type Head = {first: number; last: number; lines: HLine[]};

const FPS = 30;
export const REVEAL = 5; // frames, ghost → sharp
const CLEAR = 4; // frames, old headline out
export const TOP = 205; // top of the stack (px, vertical)
export const MAXW = 900;
const BIG_MAX = 145, NORM = 80, NORM_MIN = 72;
/** where the stack sits: vertical = the head band; horizontal = the text column (§2) */
export type Box = {left: number; width: number; top: number; maxw: number};
export const VBOX: Box = {left: 0, width: 1080, top: TOP, maxw: MAXW};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const norm = (s: string) => s.replace(/[ً-ْٰـ"«»“”.،,؟?…:!]/g, '').trim();

/** parse the notation and bind it to the word track; throws on any mismatch */
export const parseHeads = (src: string[], words: Word[]): Head[] => {
	let n = 0;
	const heads = src.map((h) => {
		const first = n;
		const lines = h.split(' / ').map((raw) => {
			let s = raw.trim();
			const big = /\(B\)\s*$/.test(s);
			s = s.replace(/\(B\)\s*$/, '').trim();
			const out: HWord[] = [];
			let key = false;
			for (let tok of s.split(/\s+/)) {
				let open = false, close = false;
				if (tok.startsWith('**')) { open = true; tok = tok.slice(2); }
				if (tok.endsWith('**')) { close = true; tok = tok.slice(0, -2); }
				if (open) key = true;
				const w = words[n];
				if (!w) throw new Error(`headline «${h}»: more tokens than words (at «${tok}»)`);
				if (norm(w.text) !== norm(tok)) throw new Error(`headline «${h}»: token «${tok}» ≠ word ${n} «${w.text}»`);
				out.push({i: n, text: w.text, key});
				n++;
				if (close) key = false;
			}
			return {big, words: out};
		});
		return {first, last: n - 1, lines};
	});
	if (n !== words.length) throw new Error(`headlines use ${n} words, the track has ${words.length}`);
	return heads;
};

let ctx: CanvasRenderingContext2D | null = null;
const measure = (text: string, size: number) => {
	ctx ??= document.createElement('canvas').getContext('2d');
	ctx!.font = `900 ${size}px ${FACE}`;
	ctx!.direction = 'rtl';
	return ctx!.measureText(text).width;
};
/** font size of a line: big lines fill ≈ 860 px up to 145 px; normal lines 80 px, shrunk to fit 900 (never < 72) */
export const lineSize = (l: HLine, maxw = MAXW) => {
	const text = l.words.map((w) => w.text).join(' ');
	const w100 = measure(text, 100);
	if (l.big) return Math.min(BIG_MAX, Math.floor(((maxw - 40) / w100) * 100));
	const s = Math.min(NORM, Math.floor((maxw / w100) * 100));
	if (s < NORM_MIN) throw new Error(`line «${text}» needs ${s} px: split the clause (§13)`);
	return s;
};
export const lineHeight = (size: number, big: boolean) => Math.round(size * (big ? 1.18 : 1.32));
/** bottom of a headline's stack (px), for the stage-overlap check */
export const stackBottom = (h: Head) => TOP + h.lines.reduce((a, l) => a + lineHeight(lineSize(l), l.big), 0);

export const HeadlineTrack: React.FC<{heads: Head[]; words: Word[]; frame: number; box?: Box}> = ({heads, words, frame, box = VBOX}) => {
	const on = (i: number) => Math.round(words[i].t * FPS);
	// the headline whose first word has been heard; the previous one clears over CLEAR frames
	let k = -1;
	for (let j = 0; j < heads.length; j++) if (frame >= on(heads[j].first)) k = j;
	const shown: {h: Head; o: number; blur: number}[] = [];
	if (k >= 0) {
		const start = on(heads[k].first);
		if (k > 0 && frame < start + CLEAR) {
			const p = (frame - start) / CLEAR;
			shown.push({h: heads[k - 1], o: 1 - p, blur: 10 * p});
		}
		shown.push({h: heads[k], o: 1, blur: 0});
	}
	return (
		<>
			{shown.map(({h, o, blur}) => (
				<div key={h.first} style={{position: 'absolute', top: box.top, left: box.left, width: box.width, direction: 'rtl', textAlign: 'center', opacity: o, filter: blur ? `blur(${blur}px)` : undefined, fontFamily: FACE, fontWeight: 900}}>
					{h.lines.map((l, li) => {
						const size = lineSize(l, box.maxw);
						return (
							<div key={li} style={{fontSize: size, lineHeight: `${lineHeight(size, l.big)}px`, whiteSpace: 'nowrap'}}>
								{l.words.map((w, wi) => {
									const p = interpolate(frame, [on(w.i), on(w.i) + REVEAL], [0, 1], cl);
									const seen = frame >= on(w.i);
									return (
										<React.Fragment key={w.i}>
											{wi ? ' ' : null}
											<span style={{display: 'inline-block', color: w.key ? C.primary : C.text, opacity: seen ? 0.25 + 0.75 * p : 0, filter: seen && p < 1 ? `blur(${12 * (1 - p)}px)` : undefined}}>
												{w.text}
											</span>
										</React.Fragment>
									);
								})}
							</div>
						);
					})}
				</div>
			))}
		</>
	);
};

/** the chapter chip (§5): white pill, number dot, label; pops on `from`, leaves on `to` (frames) */
export const Chip: React.FC<{n: number; label: string; frame: number; from: number; to: number; box?: Box}> = ({n, label, frame, from, to, box = VBOX}) => {
	if (frame < from || frame >= to + 6) return null;
	const pin = interpolate(frame, [from, from + 8], [0, 1], cl);
	const pout = interpolate(frame, [to, to + 6], [1, 0], cl);
	const s = interpolate(pin, [0, 0.6, 1], [0.85, 1.04, 1]);
	const digits = '٠١٢٣٤٥٦٧٨٩';
	return (
		<div style={{position: 'absolute', top: box.top - 93, left: box.left, width: box.width, display: 'flex', justifyContent: 'center', opacity: pin * pout}}>
			<div style={{transform: `scale(${s})`, direction: 'rtl', display: 'flex', alignItems: 'center', gap: 16, height: 86, padding: '0 34px 0 30px', borderRadius: 43, background: C.surface, boxShadow: '0 10px 28px rgba(15,26,22,0.12)', fontFamily: FACE, fontWeight: 900, fontSize: 40, color: C.text}}>
				<div style={{width: 54, height: 54, borderRadius: 27, background: C.primary, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, lineHeight: 1}}>{digits[n]}</div>
				<div style={{lineHeight: 1, paddingBottom: 6}}>{label}</div>
			</div>
		</div>
	);
};
