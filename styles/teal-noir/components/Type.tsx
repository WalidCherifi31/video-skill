// Teal Noir type (style.md §4, §5): the headline (the scene's key phrase, 1–3 short lines of
// heavy / italic / light words, one word may sit on a teal box), the caption line (the whole VO,
// word-synced, the spoken word lit teal), the ghost word and the corner bracket.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FACE, ROLE_COLOR, Role, SIZE} from './tokens';

export type Token = {
	/** caption word index (text and onset come from the word track) */
	i: number;
	role?: 'heavy' | 'italic' | 'light';
	color?: string;
	/** size multiplier against the role's size */
	k?: number;
	/** teal highlight box behind the word (dark text), grows from the reading side on the onset */
	box?: boolean;
	/** replace the shown text (timing stays the spoken word's) */
	show?: string;
};
export type Line = Token[];
export type Word = {text: string; t: number; end: number};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
/** Display form: drop the sentence dot / comma / colon at the end; keep ؟ and «». */
export const display = (s: string) => s.replace(/[.…،,:]+$/, '');

let ctx2d: CanvasRenderingContext2D | null = null;
export const measure = (text: string, role: Role, px: number): number => {
	if (typeof document === 'undefined') return 0;
	ctx2d = ctx2d ?? document.createElement('canvas').getContext('2d');
	if (!ctx2d) return 0;
	const f = FACE[role];
	ctx2d.font = `${f.style} ${f.weight} ${px}px ${f.family}`;
	return ctx2d.measureText(text).width;
};

const tokText = (tok: Token, words: Word[]) => tok.show ?? display(words[tok.i].text);
const tokRole = (tok: Token): Role => tok.role ?? 'heavy';

/** One headline line; shrinks as a whole when wider than maxWidth (auto-fit). */
const HLine: React.FC<{line: Line; words: Word[]; time: number; dir: 'rtl' | 'ltr'; S: number; maxWidth: number}> = ({line, words, time, dir, S, maxWidth}) => {
	const gap = 0.26;
	const sizes = line.map((tok) => SIZE[tokRole(tok)] * (tok.k ?? 1) * S);
	const widths = line.map((tok, k) => measure(tokText(tok, words), tokRole(tok), sizes[k]) + (tok.box ? sizes[k] * 0.6 : 0));
	const total = widths.reduce((a, b) => a + b, 0) + line.slice(1).reduce((a, _, k) => a + sizes[k + 1] * gap, 0);
	const fit = total > maxWidth && total > 0 ? maxWidth / total : 1;
	const from = dir === 'rtl' ? 1 : -1; // words slide in from the reading start
	return (
		<div style={{display: 'flex', direction: dir, alignItems: 'baseline', gap: `0 ${gap}em`, whiteSpace: 'nowrap', fontSize: Math.max(...sizes) * fit}}>
			{line.map((tok, k) => {
				const role = tokRole(tok);
				const face = FACE[role];
				const px = sizes[k] * fit;
				const w = words[tok.i];
				const p = easeOut((time - w.t) / 0.22);
				const boxP = easeOut((time - w.t + 0.04) / 0.26);
				const color = tok.box ? C.onTeal : tok.color ?? ROLE_COLOR[role] ?? C.text;
				return (
					<span
						key={k}
						style={{
							position: 'relative',
							display: 'inline-block',
							fontFamily: face.family,
							fontWeight: face.weight,
							fontStyle: face.style,
							fontSize: px,
							lineHeight: role === 'italic' ? 1.25 : 1.12,
							color,
							padding: tok.box ? `0 ${0.3 * px}px` : 0,
							textShadow: tok.box ? 'none' : `0 ${4 * S}px ${18 * S}px rgba(0,0,0,0.45)`,
						}}
					>
						{tok.box && (
							<span
								style={{
									position: 'absolute',
									inset: `${0.12 * px}px 0 ${0.06 * px}px 0`,
									background: C.teal,
									transform: `scaleX(${boxP})`,
									transformOrigin: dir === 'rtl' ? 'right' : 'left',
								}}
							/>
						)}
						<span
							style={{
								position: 'relative',
								display: 'inline-block',
								opacity: interpolate(p, [0, 0.4], [0, 1], clamp),
								transform: `translateX(${from * (1 - p) * 70 * S}px)`,
								filter: p < 1 ? `blur(${(1 - p) * 16 * S}px)` : undefined,
							}}
						>
							{tokText(tok, words)}
						</span>
					</span>
				);
			})}
		</div>
	);
};

export const Headline: React.FC<{lines: Line[]; words: Word[]; time: number; dir: 'rtl' | 'ltr'; S: number; maxWidth: number; align?: 'start' | 'center'}> = ({lines, words, time, dir, S, maxWidth, align = 'start'}) => (
	<div style={{display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', direction: dir, gap: 2 * S}}>
		{lines.map((ln, k) => (
			<HLine key={k} line={ln} words={words} time={time} dir={dir} S={S} maxWidth={maxWidth} />
		))}
	</div>
);

/** Split the VO into caption chunks: never across a scene start, at most `max` px wide. */
export const captionChunks = (words: Word[], sceneFirsts: number[], S: number, maxWidth: number): number[][] => {
	const px = SIZE.caption * S;
	const space = px * 0.3;
	const firsts = [...new Set([0, ...sceneFirsts])].sort((a, b) => a - b);
	const chunks: number[][] = [];
	firsts.forEach((f, k) => {
		const end = k + 1 < firsts.length ? firsts[k + 1] : words.length;
		const idx = Array.from({length: end - f}, (_, j) => f + j);
		const ws = idx.map((i) => measure(display(words[i].text), 'caption', px));
		const total = ws.reduce((a, b) => a + b, 0) + space * (idx.length - 1);
		// balanced split: n parts of about equal width, never a one-word orphan when avoidable
		const n = Math.max(1, Math.ceil(total / maxWidth));
		const target = total / n;
		let cur: number[] = [];
		let width = 0;
		idx.forEach((i, j) => {
			const add = (cur.length ? space : 0) + ws[j];
			const left = idx.length - j;
			if (cur.length && width + add / 2 > target && chunks.length < 1e9 && left > 1 && cur.length > 1) {
				chunks.push(cur);
				cur = [];
				width = 0;
			}
			cur.push(i);
			width += (cur.length > 1 ? space : 0) + ws[j];
		});
		if (cur.length) chunks.push(cur);
	});
	return chunks;
};

/** The caption line: the chunk holding the current word; spoken words white, the current one teal. */
export const CaptionLine: React.FC<{words: Word[]; chunks: number[][]; time: number; dir: 'rtl' | 'ltr'; S: number}> = ({words, chunks, time, dir, S}) => {
	// current word: the last one whose onset has passed
	let cur = -1;
	words.forEach((w, i) => {
		if (time >= w.t - 0.02) cur = i;
	});
	if (cur < 0) return null;
	const chunk = chunks.find((c) => c.includes(cur));
	if (!chunk) return null;
	const last = words[chunk[chunk.length - 1]];
	const shown = easeOut((time - words[chunk[0]].t + 0.05) / 0.15) * interpolate(time, [last.end + 0.6, last.end + 0.8], [1, 0], clamp);
	const px = SIZE.caption * S;
	const face = FACE.caption;
	return (
		<div style={{display: 'flex', direction: dir, justifyContent: 'center', gap: `0 ${px * 0.3}px`, opacity: shown, whiteSpace: 'nowrap'}}>
			{chunk.map((i) => {
				const w = words[i];
				const said = time >= w.t - 0.02;
				const now = i === cur && time < w.end + 0.25;
				return (
					<span
						key={i}
						style={{
							fontFamily: face.family,
							fontWeight: face.weight,
							fontSize: px,
							lineHeight: 1.3,
							color: now ? C.tealLit : said ? C.text : 'rgba(244,247,249,0.32)',
							textShadow: `0 ${2 * S}px ${10 * S}px rgba(0,0,0,0.6)`,
						}}
					>
						{display(w.text)}
					</span>
				);
			})}
		</div>
	);
};

/** The ghost word: the scene's key word, huge and faint, behind the object. */
export const GhostWord: React.FC<{text: string; t: number; width: number; S: number}> = ({text, t, width, S}) => {
	const target = SIZE.ghost * S;
	const w = measure(text, 'ghost', target);
	const px = w > width * 0.94 ? (target * width * 0.94) / w : target;
	const p = easeOut(t / 0.6);
	return (
		<div
			style={{
				width,
				textAlign: 'center',
				fontFamily: FACE.ghost.family,
				fontWeight: FACE.ghost.weight,
				fontSize: px,
				lineHeight: 1,
				color: '#FFFFFF',
				opacity: 0.07 * p,
				transform: `scale(${1.08 - 0.08 * p}) translateX(${Math.sin(t * 0.5) * 10 * S}px)`,
				whiteSpace: 'nowrap',
			}}
		>
			{display(text)}
		</div>
	);
};

/** Teal corner bracket (an L hugging a frame corner); pops from its corner. */
export const Bracket: React.FC<{corner: 'tr' | 'tl' | 'br' | 'bl'; t: number; S: number}> = ({corner, t, S}) => {
	const arm = 78 * S;
	const th = 22 * S;
	const p = easeOut((t - 0.15) / 0.3);
	const top = corner[0] === 't';
	const right = corner[1] === 'r';
	return (
		<div style={{position: 'relative', width: arm, height: arm, transform: `scale(${p})`, transformOrigin: `${right ? 'right' : 'left'} ${top ? 'top' : 'bottom'}`}}>
			<div style={{position: 'absolute', [top ? 'top' : 'bottom']: 0, left: 0, width: arm, height: th, background: C.teal}} />
			<div style={{position: 'absolute', [right ? 'right' : 'left']: 0, top: 0, width: th, height: arm, background: C.teal}} />
		</div>
	);
};
