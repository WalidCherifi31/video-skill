// 2D layers over the 3D (style.md §5 captions, §6 notification cards, §5b end card).
import React from 'react';
import {interpolate, Easing} from 'remotion';
import {FACE} from './fonts';
import {PAL} from './World';

export type Word = {i: number; text: string; t: number; end: number};
export type Tone = 'yellow' | 'coral' | 'green';
const TONE: Record<Tone, string> = {yellow: PAL.yellow, coral: PAL.coral, green: PAL.green};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const isLatin = (s: string) => /[A-Za-z]/.test(s);

/** Quotes in the script become « » on screen. */
export const shown = (s: string) => s.replace(/^"/, '«').replace(/"([.،؟!]?)$/, '$1»').replace(/([.،؟!])"$/, '$1»');

/** Caption groups: break after . ، ؟ ! : or before a word that opens a quote; max 7 words. */
export const groupWords = (words: Word[], extraBreaks: number[] = []) => {
	const starts = [0];
	let n = 0;
	words.forEach((w, k) => {
		if (k === 0) return;
		n++;
		const prev = words[k - 1].text;
		if (/[.،؟!:]["»]?$/.test(prev) || /^"/.test(w.text) || n >= 7 || extraBreaks.includes(w.i)) {
			starts.push(k);
			n = 0;
		}
	});
	return starts;
};

/** Centred caption band; words build one by one with a short drop + blur; the group dissolves out. */
export const Captions: React.FC<{words: Word[]; time: number; tones: Record<number, Tone>; starts: number[]; scale?: number; top?: number; maxWidth?: number; hideFrom?: number}> = ({
	words, time, tones, starts, scale = 1, top = 200, maxWidth = 820, hideFrom = Infinity,
}) => {
	if (time >= hideFrom) return null;
	let g = -1;
	for (let k = 0; k < starts.length; k++) if (words[starts[k]].t - 0.02 <= time) g = k;
	if (g < 0) return null;
	const from = starts[g];
	const to = g + 1 < starts.length ? starts[g + 1] : words.length;
	const nextT = g + 1 < starts.length ? words[starts[g + 1]].t : Infinity;
	const out = interpolate(time, [nextT - 0.12, nextT], [0, 1], clamp);
	const items: React.ReactNode[] = [];
	let latin: React.ReactNode[] = [];
	const flush = () => {
		if (latin.length) items.push(<span key={`l${items.length}`} style={{direction: 'ltr', unicodeBidi: 'isolate', display: 'inline-flex', gap: '0.28em'}}>{latin}</span>);
		latin = [];
	};
	for (let k = from; k < to; k++) {
		const w = words[k];
		const p = interpolate(time, [w.t - 0.02, w.t + 0.12], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
		if (p <= 0) continue;
		const tone = tones[w.i];
		const el = (
			<span
				key={w.i}
				style={{
					display: 'inline-block',
					color: tone ? TONE[tone] : '#FFFFFF',
					opacity: p * (1 - out),
					transform: `translateY(${(1 - p) * -16 + out * 8}px)`,
					filter: `blur(${(1 - p) * 5 + out * 5}px)`,
				}}
			>
				{shown(w.text)}
			</span>
		);
		if (isLatin(w.text)) latin.push(el);
		else {
			flush();
			items.push(el);
		}
	}
	flush();
	return (
		<div
			style={{
				position: 'absolute', top: top * scale, left: 0, right: 0, display: 'flex', justifyContent: 'center',
			}}
		>
			<div
				style={{
					maxWidth: maxWidth * scale, direction: 'rtl', textAlign: 'center', fontFamily: FACE, fontWeight: 800,
					fontSize: 72 * scale, lineHeight: 1.28, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: '0.26em',
					textShadow: '0 4px 10px rgba(0,0,0,0.45), 0 1px 2px rgba(0,0,0,0.35)',
				}}
			>
				{items}
			</div>
		</div>
	);
};

/** `to`: the card travels to y between at and at + dur, shrinking into a phone when `into`. */
/** x: offset of the card's centre from the frame centre (design px, before scale); the engine sets it in split shots. */
export type Card = {from: number; until?: number; sender?: string; text: string; icon?: 'bell' | 'chat'; y: number; x?: number; to?: {y: number; x?: number; at: number; dur?: number; into?: boolean}};

/** Cream notification card (style.md §6): pops with overshoot, leaves with a blur. */
export const NotifyCard: React.FC<{card: Card; time: number; scale?: number}> = ({card, time, scale = 1}) => {
	const p = interpolate(time, [card.from, card.from + 0.22], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
	const q = card.until ? interpolate(time, [card.until - 0.13, card.until], [0, 1], clamp) : 0;
	if (p <= 0 || q >= 1) return null;
	const s = scale;
	const m = card.to ? interpolate(time, [card.to.at, card.to.at + (card.to.dur ?? 0.6)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
	const y = card.to ? card.y + (card.to.y - card.y) * m : card.y;
	const x = (card.x ?? 0) + ((card.to?.x ?? card.x ?? 0) - (card.x ?? 0)) * m;
	const shrink = card.to?.into ? 1 - 0.75 * Math.max(0, (m - 0.6) / 0.4) : 1;
	const gone = card.to?.into && m >= 1;
	if (gone) return null;
	return (
		<div style={{position: 'absolute', top: y * s, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateX(${x * s}px) scale(${shrink})`, opacity: shrink < 1 ? (shrink - 0.25) / 0.75 : 1}}>
			<div
				style={{
					width: 820 * s, background: '#FFF6DC', borderRadius: 26 * s, border: `${3 * s}px solid ${PAL.ink}`, boxShadow: `0 ${7 * s}px 0 ${PAL.ink}, 0 ${18 * s}px ${40 * s}px rgba(0,0,0,0.35)`,
					padding: `${20 * s}px ${34 * s}px`, direction: 'rtl', fontFamily: FACE,
					opacity: Math.min(1, p * 1.4) * (1 - q), transform: `translateY(${(1 - p) * 18 * s}px) scale(${0.86 + 0.14 * p})`, filter: `blur(${q * 6}px)`,
				}}
			>
				{card.sender && (
					<div style={{display: 'flex', alignItems: 'center', gap: 10 * s, fontSize: 24 * s, fontWeight: 700, color: '#6B7280'}}>
						<span style={{width: 12 * s, height: 12 * s, borderRadius: 99, background: PAL.green, display: 'inline-block'}} />
						{card.sender}
					</div>
				)}
				<div style={{display: 'flex', alignItems: 'center', gap: 16 * s, fontSize: 38 * s, fontWeight: 800, color: PAL.ink, lineHeight: 1.35}}>
					{card.icon === 'bell' && <Bell size={40 * s} />}
					{card.icon === 'chat' && <ChatIcon size={40 * s} color={PAL.green} />}
					<span>{card.text}</span>
				</div>
			</div>
		</div>
	);
};

export const Bell: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 24 24">
		<path d="M12 3c-3.3 0-6 2.7-6 6v4l-2 3h16l-2-3V9c0-3.3-2.7-6-6-6z" fill={PAL.yellow} stroke={PAL.ink} strokeWidth={1.6} strokeLinejoin="round" />
		<circle cx={12} cy={19.5} r={2.2} fill={PAL.ink} />
	</svg>
);

export const ChatIcon: React.FC<{size: number; color: string}> = ({size, color}) => (
	<svg width={size} height={size} viewBox="0 0 24 24">
		<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill={color} />
		<path d="M8 10.5h8M8 13.5h5" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" />
	</svg>
);
