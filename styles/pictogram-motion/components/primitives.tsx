// Pictogram geometry: round-capped bars, discs, rings, capsules, half-discs.
// Everything a pictogram draws must come from these (style.md §1, §6).
import React from 'react';

export const Bar: React.FC<{x1: number; y1: number; x2: number; y2: number; w: number; c: string; o?: number}> = ({
	x1, y1, x2, y2, w, c, o,
}) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;

export const Disc: React.FC<{cx: number; cy: number; r: number; c: string; o?: number}> = ({cx, cy, r, c, o}) => (
	<circle cx={cx} cy={cy} r={Math.max(r, 0)} fill={c} opacity={o} />
);

export const Ring: React.FC<{cx: number; cy: number; r: number; w: number; c: string; o?: number}> = ({cx, cy, r, w, c, o}) => (
	<circle cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth={w} opacity={o} />
);

/** Axis-aligned capsule / rounded block. rx defaults to full round. */
export const Capsule: React.FC<{x: number; y: number; w: number; h: number; c: string; rx?: number; o?: number}> = ({
	x, y, w, h, c, rx, o,
}) => <rect x={x} y={y} width={w} height={h} rx={rx ?? Math.min(w, h) / 2} fill={c} opacity={o} />;

/** Half-disc with its flat side facing `facing` (the dome points the other way). */
export const HalfDisc: React.FC<{cx: number; cy: number; r: number; c: string; facing?: 'down' | 'up' | 'left' | 'right'}> = ({
	cx, cy, r, c, facing = 'down',
}) => {
	const rot = {down: 0, left: 90, up: 180, right: 270}[facing];
	return (
		<path
			d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} Z`}
			fill={c}
			transform={`rotate(${rot} ${cx} ${cy})`}
		/>
	);
};
