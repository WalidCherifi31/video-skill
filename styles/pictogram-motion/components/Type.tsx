// Type layer: titles that slide up out of a mask, the second-language line,
// mono tag chips, and the broadcast HUD (corner meta + progress ticks).
import React from 'react';
import {interpolate} from 'remotion';
import {FONTS} from './tokens';

/** Exponential ease-out that lands exactly on 1 (Remotion's Easing.exp stops at 0.999). */
export const easeOutExpo = (x: number) => (x >= 1 ? 1 : (1 - Math.pow(2, -10 * x)) / (1 - Math.pow(2, -10)));
export const easeInOutExpo = (x: number) =>
	x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;

/** Slide-up reveal from a mask. t = seconds since card start.
 * `bleed` px of room below the line so descenders (ي dots, ج tails) are never clipped by the mask.
 */
export const MaskReveal: React.FC<{t: number; delay: number; dur?: number; bleed?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
	t, delay, dur = 0.5, bleed = 12, children, style,
}) => {
	const p = interpolate(t, [delay, delay + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOutExpo});
	return (
		<div style={{overflow: 'hidden', paddingBottom: bleed, marginBottom: -bleed, paddingTop: bleed * 0.5, marginTop: -bleed * 0.5, ...style}}>
			<div style={{transform: `translateY(${(1 - p) * 140}%)`}}>{children}</div>
		</div>
	);
};

export const TagChip: React.FC<{text: string; bg: string; fg: string}> = ({text, bg, fg}) => (
	<span
		style={{
			display: 'inline-block',
			background: bg,
			color: fg,
			fontFamily: `'${FONTS.mono}', '${FONTS.arabic}'`,
			fontWeight: 500,
			fontSize: 26,
			letterSpacing: '0.14em',
			textTransform: 'uppercase',
			padding: '12px 26px 10px',
			borderRadius: 999,
			whiteSpace: 'nowrap',
		}}
	>
		{text}
	</span>
);

/** Corner meta in mono + a progress bar of N ticks. Mirrors for RTL. */
export const Hud: React.FC<{
	width: number;
	height: number;
	index: number; // 0-based card index
	total: number;
	chapterNo: number;
	chapterLabel: string;
	color: string;
	dir: 'rtl' | 'ltr';
	pad: number;
	/** corner meta text (chapter, n / N); off since 0.8.0, the progress ticks stay */
	meta?: boolean;
}> = ({width, height, index, total, chapterNo, chapterLabel, color, dir, pad, meta: showMeta = false}) => {
	const meta: React.CSSProperties = {
		position: 'absolute',
		top: pad * 0.75,
		fontFamily: `'${FONTS.mono}'`,
		fontWeight: 500,
		fontSize: 24,
		letterSpacing: '0.18em',
		color,
		direction: 'ltr',
	};
	const startSide = dir === 'rtl' ? 'right' : 'left';
	const endSide = dir === 'rtl' ? 'left' : 'right';
	const tick = width > height ? 28 : 36; // horizontal keeps the bar inside the text column
	const gap = width > height ? 10 : 12;
	const barW = total * tick + (total - 1) * gap;
	return (
		<>
			{showMeta && <div style={{...meta, [startSide]: pad}}>
				CH {String(chapterNo).padStart(2, '0')} — {chapterLabel}
			</div>}
			{showMeta && <div style={{...meta, [endSide]: pad}}>
				{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
			</div>}
			<svg width={barW} height={48} style={{position: 'absolute', bottom: pad * 0.7, [startSide]: pad}}>
				{Array.from({length: total}).map((_, i) => {
					// progress fills from the reading start: right→left in RTL
					const slot = dir === 'rtl' ? total - 1 - i : i;
					const x = slot * (tick + gap);
					const cur = i === index;
					const done = i < index;
					const h = cur ? 44 : 16;
					return <rect key={i} x={x} y={48 - h} width={tick} height={h} rx={3} fill={color} opacity={cur ? 1 : done ? 0.5 : 0.18} />;
				})}
			</svg>
		</>
	);
};
