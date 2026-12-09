// Kinetic type (style.md §4–§5): the VO is built on screen word by word, each word entering on
// its spoken onset, with typefaces mixed inside one phrase. Lines are designed in the storyboard
// (which words share a line, which role each word takes); layout space is reserved from the
// start so words build up in place.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FACE, Role, SIZE} from './tokens';

export type Token = {
	/** caption word index (text and onset come from the word track) */
	i: number;
	role?: Role;
	color?: string;
	/** size multiplier against the role's size */
	k?: number;
	/** dotted selection box with handles, drawn just after the word is spoken */
	box?: boolean;
	/** a struck number/word: accent bar drawn across it at this absolute time */
	strikeAt?: number;
	/** glyph swap: flickers through other faces for a few frames on entry */
	glitch?: boolean;
	/** replace the shown text (e.g. a number written in digits); timing stays the spoken word's */
	show?: string;
	/** count up to this value between the word's onset and `countEnd` (absolute s) */
	count?: {to: number; end: number; prefix?: string};
};
export type Line = Token[];
export type Word = {text: string; t: number; end: number};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
/** Display form: drop the sentence dot and the ellipsis; keep ؟ ، and «». */
const display = (s: string) => s.replace(/[.…]+$/, '');
const digits = (n: number) => Math.round(n).toLocaleString('en-US');

const SelectionBox: React.FC<{p: number}> = ({p}) => {
	const h = 11;
	const corner = (x: string, y: string) => (
		<div style={{position: 'absolute', [x]: -h / 2 - 2, [y]: -h / 2 - 2, width: h, height: h, background: C.white, border: `2.5px solid ${C.ink}`}} />
	);
	return (
		<div style={{position: 'absolute', inset: '6% -10px 2% -10px', border: `2.5px dashed ${C.ink}`, opacity: p, transform: `scale(${1.08 - 0.08 * p})`}}>
			{corner('left', 'top')}
			{corner('right', 'top')}
			{corner('left', 'bottom')}
			{corner('right', 'bottom')}
		</div>
	);
};

/** Text a token shows once it has settled (the final number of a count-up). */
const finalText = (tok: Token, w: Word) => (tok.count ? (tok.count.prefix ?? '') + digits(tok.count.to) : tok.show ?? display(w.text));

let ctx2d: CanvasRenderingContext2D | null = null;
/** Width in px of a settled token at fit 1 (canvas measure with the loaded faces). */
const tokenWidth = (tok: Token, w: Word, scale: number): number => {
	if (typeof document === 'undefined') return 0;
	ctx2d = ctx2d ?? document.createElement('canvas').getContext('2d');
	if (!ctx2d) return 0;
	const role = tok.role ?? 'serif';
	const face = FACE[role];
	const fs = SIZE[role] * (tok.k ?? 1) * scale;
	ctx2d.font = `${face.style} ${face.weight} ${fs}px ${face.family}`;
	return ctx2d.measureText(finalText(tok, w)).width + (tok.box ? fs * 0.16 : 0);
};

/**
 * Auto-fit (style.md §4): a line never runs wider than its column. The line's key token (the one
 * with the largest set size) keeps its size; the other tokens shrink first, down to half; only
 * then does the whole line shrink. Returns one size factor per token (1 = as designed).
 */
export const fitLine = (ln: Line, words: Word[], scale: number, maxWidth: number | undefined, gapPx: number): number[] => {
	const ones = ln.map(() => 1);
	if (!maxWidth || ln.length === 0) return ones;
	const ws = ln.map((t) => tokenWidth(t, words[t.i], scale));
	const gaps = gapPx * (ln.length - 1);
	const total = ws.reduce((a, b) => a + b, 0) + gaps;
	if (total <= maxWidth || total === 0) return ones;
	const size = (t: Token) => SIZE[t.role ?? 'serif'] * (t.k ?? 1);
	const key = ln.reduce((best, t, k) => (size(t) > size(ln[best]) ? k : best), 0);
	const rest = total - gaps - ws[key];
	const a = rest > 0 ? Math.max(0.5, (maxWidth - gaps - ws[key]) / rest) : 1;
	const fit = ln.map((_, k) => (k === key ? 1 : Math.min(1, a)));
	const after = ws.reduce((sum, wd, k) => sum + wd * fit[k], 0) + gaps;
	const u = after > maxWidth ? maxWidth / after : 1;
	return fit.map((f) => f * u);
};

export const KWord: React.FC<{tok: Token; w: Word; time: number; scale: number; fit?: number; dir?: 'rtl' | 'ltr'}> = ({tok, w, time, scale, fit = 1, dir = 'ltr'}) => {
	const role = tok.role ?? 'serif';
	const face = FACE[role];
	const fs = SIZE[role] * (tok.k ?? 1) * scale * fit;
	const t0 = w.t - 0.05;
	const focus = role !== 'serif' && role !== 'naskh';
	const dur = focus ? 0.32 : 0.24;
	const p = easeOut((time - t0) / dur);
	const blur = focus ? (1 - p) * 26 * scale : (1 - p) * 10 * scale;
	const opacity = time < t0 ? 0 : focus ? 0.3 + 0.7 * p : p;
	const dy = focus ? 0 : (1 - p) * 34 * scale;
	const sc = focus ? 1.06 - 0.06 * p : 1;
	// glyph swap: 3 frames of other faces right after entry
	let fam = face.family;
	let style = face.style;
	if (tok.glitch && time >= t0 && time < t0 + 0.2) {
		const f = Math.floor((time - t0) / 0.066);
		const alt = [FACE.script, FACE.naskh, FACE.heavy][f % 3];
		fam = alt.family;
		style = alt.style;
	}
	let text = tok.show ?? display(w.text);
	if (tok.count) {
		const k = easeOut(interpolate(time, [w.t, tok.count.end], [0, 1], clamp));
		text = (tok.count.prefix ?? '') + digits(tok.count.to * k);
	}
	const isWide = role === 'wide';
	const color = tok.color ?? C.ink;
	const boxP = tok.box ? interpolate(time, [w.end - 0.05, w.end + 0.2], [0, 1], clamp) : 0;
	const strikeP = tok.strikeAt !== undefined ? easeOut((time - tok.strikeAt) / 0.3) : 0;
	return (
		<span
			style={{
				position: 'relative',
				display: 'inline-block',
				fontFamily: fam,
				fontWeight: face.weight,
				fontStyle: style,
				fontSize: fs,
				lineHeight: role === 'heavy' ? 1.0 : 1.2,
				color,
				opacity,
				filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
				transform: `translateY(${dy}px) scale(${sc})`,
				whiteSpace: 'nowrap',
				textShadow: isWide && color === C.amber ? `0 0 ${fs * 0.35}px rgba(255,154,46,0.55), 0 0 ${fs * 0.9}px rgba(255,154,46,0.35)` : undefined,
				direction: tok.count || tok.show ? 'ltr' : undefined,
				padding: tok.box ? `0 ${fs * 0.08}px` : undefined,
			}}
		>
			{text}
			{boxP > 0 && <SelectionBox p={boxP} />}
			{strikeP > 0 && (
				// the strike draws from the reading start (right in RTL), even across a digits token
				<span style={{position: 'absolute', left: '-4%', right: '-4%', top: '52%', height: fs * 0.08, background: C.redOrange, borderRadius: fs, transformOrigin: dir === 'rtl' ? 'right' : 'left', transform: `scaleX(${strikeP})`}} />
			)}
		</span>
	);
};

export const Phrase: React.FC<{
	lines: Line[];
	words: Word[];
	time: number;
	dir: 'rtl' | 'ltr';
	align?: 'start' | 'center';
	scale?: number;
	gap?: number;
	/** column width in px: lines wider than this are auto-fitted (fitLine) */
	maxWidth?: number;
}> = ({lines, words, time, dir, align = 'start', scale = 1, gap = 0.26, maxWidth}) => (
	<div style={{direction: dir, display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start'}}>
		{lines.map((ln, li) => {
			const fit = fitLine(ln, words, scale, maxWidth, gap * 60 * scale);
			return (
				<div key={li} style={{display: 'flex', alignItems: 'baseline', columnGap: `${gap}em`, fontSize: 60 * scale, marginTop: li ? -6 * scale : 0}}>
					{ln.map((tok, k) => (
						<KWord key={k} tok={tok} w={words[tok.i]} time={time} scale={scale} fit={fit[k]} dir={dir} />
					))}
				</div>
			);
		})}
	</div>
);

/** The hook card: an indigo rounded box grows from a flat bar, then its words rise inside it. */
export const TitleBox: React.FC<{lines: Line[]; words: Word[]; time: number; dir: 'rtl' | 'ltr'; t0: number; scale?: number}> = ({lines, words, time, dir, t0, scale = 1}) => {
	const grow = easeOut((time - t0) / 0.28);
	const round = easeOut((time - t0 - 0.35) / 0.4);
	return (
		<div
			style={{
				background: C.indigo,
				borderRadius: (6 + 40 * round) * scale,
				padding: `${36 * scale}px ${56 * scale}px ${44 * scale}px`,
				transformOrigin: 'center',
				transform: `scaleY(${0.04 + 0.96 * grow})`,
				opacity: time < t0 ? 0 : 1,
			}}
		>
			<Phrase lines={lines.map((l) => l.map((t) => ({role: 'title' as Role, color: C.white, ...t})))} words={words} time={time} dir={dir} scale={scale} gap={0.22} />
		</div>
	);
};
