// Grid-snapped transitions (style.md §8). Each returns how the INCOMING card is
// revealed at progress e ∈ [0, 1]: a CSS clip-path, a transform, or both, plus
// what happens to the OUTGOING card. Never dissolves.
import {CELL} from './tokens';
import {easeInOutExpo, easeOutExpo} from './Type';

export type TransitionKind = 'cut' | 'rows' | 'columns' | 'quarters' | 'push' | 'whip' | 'flash' | 'morph';

/** Seconds before / after the cut that each transition occupies. */
export const WINDOWS: Record<TransitionKind, {pre: number; post: number}> = {
	cut: {pre: 0, post: 0},
	rows: {pre: 0.12, post: 0.2},
	columns: {pre: 0.12, post: 0.2},
	quarters: {pre: 0.12, post: 0.22},
	push: {pre: 0.12, post: 0.2},
	whip: {pre: 0.1, post: 0.2},
	flash: {pre: 0.15, post: 0.25},
	morph: {pre: 0.3, post: 0.45}, // = MORPH_WINDOW in morph.ts
};

const S = CELL;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const stag = (e: number, i: number, n: number, st: number) => c01((e - i * st) / Math.max(1e-6, 1 - st * (n - 1)));

const rect = (x: number, y: number, w: number, h: number) => `M ${x} ${y} h ${w} v ${h} h ${-w} Z`;
const circle = (cx: number, cy: number, r: number) =>
	r <= 0 ? '' : `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;

export type Reveal = {inStyle: React.CSSProperties; outStyle: React.CSSProperties; hideIncoming?: boolean};

export const reveal = (kind: TransitionKind, e: number, W: number, H: number, dir: 'rtl' | 'ltr'): Reveal => {
	// forward motion: in RTL the story moves leftward, new content enters from the left
	const fwd = dir === 'rtl' ? 1 : -1;
	if (e >= 1 || kind === 'cut') return {inStyle: {}, outStyle: {}};
	switch (kind) {
		case 'rows': {
			const n = Math.ceil(H / S);
			const d = Array.from({length: n})
				.map((_, r) => {
					const k = easeOutExpo(stag(e, r, n, 0.035));
					return rect((r % 2 ? 1 : -1) * (1 - k) * W, r * S, W, S + 1);
				})
				.join(' ');
			return {inStyle: {clipPath: `path('${d}')`}, outStyle: {}};
		}
		case 'columns': {
			const n = Math.ceil(W / S);
			const d = Array.from({length: n})
				.map((_, c) => {
					const order = dir === 'rtl' ? n - 1 - c : c; // reading start drops first
					const k = easeOutExpo(stag(e, order, n, 0.06));
					return rect(c * S, -(1 - k) * H, S + 1, H);
				})
				.join(' ');
			return {inStyle: {clipPath: `path('${d}')`}, outStyle: {}};
		}
		case 'quarters': {
			const cols = Math.ceil(W / S);
			const rows = Math.ceil(H / S);
			const parts: string[] = [];
			for (let i = 0; i <= cols; i++) {
				for (let j = 0; j <= rows; j++) {
					const fromStart = dir === 'rtl' ? (cols - i) / cols : i / cols;
					const dist = (fromStart + j / rows) / 2;
					const k = easeOutExpo(c01(e * 1.7 - dist * 0.7));
					parts.push(circle(i * S, j * S, k * S * 0.75));
				}
			}
			return {inStyle: {clipPath: `path('${parts.join(' ')}')`}, outStyle: {}};
		}
		case 'push':
		case 'whip': {
			const k = easeInOutExpo(e);
			return {
				inStyle: {transform: `translateX(${-fwd * (1 - k) * W}px)`},
				outStyle: {transform: `translateX(${fwd * k * W}px)`},
			};
		}
		case 'morph':
			// same ground on both sides: the new scene simply takes over at T (the carrier bridges it)
			return {inStyle: {}, outStyle: {}, hideIncoming: e < WINDOWS.morph.pre / (WINDOWS.morph.pre + WINDOWS.morph.post)};
		case 'flash':
			// the flash overlay covers the cut; the incoming card shows only once covered
			return {inStyle: {}, outStyle: {}, hideIncoming: e < WINDOWS.flash.pre / (WINDOWS.flash.pre + WINDOWS.flash.post)};
	}
	return {inStyle: {}, outStyle: {}};
};

/** Rows of the full-contrast flash pattern: slide in from alternating sides, hold, slide out. */
export const flashRowOffset = (time: number, T: number, W: number) => {
	const {pre, post} = WINDOWS.flash;
	const pin = easeOutExpo(c01((time - (T - pre)) / pre));
	const pout = easeInOutExpo(c01((time - (T + post - 0.15)) / 0.15));
	return (r: number) => {
		const side = r % 2 ? 1 : -1;
		return side * (1 - pin) * W - side * pout * W;
	};
};
