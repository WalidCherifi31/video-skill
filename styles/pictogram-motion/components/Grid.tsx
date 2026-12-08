// Background grid (style.md §3, since 0.6.0): replaces the low-contrast pattern behind every card.
// A film uses ONE kind (since 0.8.0), at low opacity so it stays in the background.
// Three kinds, all one colour at low opacity, all on the same square step so they can be mixed:
//   lines  : continuous lines
//   dashed : dotted / dashed lines
//   dots   : a dot on every crossing only (the squares are implied)
// `layered` stacks them as graph paper: dashed minor lines, continuous major lines every
// `major` steps, and a dot on every major crossing.
// `offset` shifts the grid (px) so a camera move can travel over it later.
import React from 'react';

export type GridKind = 'lines' | 'dashed' | 'dots' | 'layered';

export const Grid: React.FC<{
	width: number;
	height: number;
	kind: GridKind;
	color: string;
	step?: number;
	major?: number;
	offset?: {x: number; y: number};
	/** overall strength, 1 = style default */
	strength?: number;
}> = ({width, height, kind, color, step = 90, major = 2, offset = {x: 0, y: 0}, strength = 1}) => {
	const ox = ((offset.x % step) + step) % step;
	const oy = ((offset.y % step) + step) % step;
	const xs: number[] = [];
	const ys: number[] = [];
	for (let x = ox - step; x <= width + step; x += step) xs.push(x);
	for (let y = oy - step; y <= height + step; y += step) ys.push(y);
	// index of a line in absolute grid space, to decide which lines are "major"
	const ix = (x: number) => Math.round((x - offset.x) / step);
	const iy = (y: number) => Math.round((y - offset.y) / step);
	const isMajX = (x: number) => ((ix(x) % major) + major) % major === 0;
	const isMajY = (y: number) => ((iy(y) % major) + major) % major === 0;

	const lines = (filter: (v: number, axis: 'x' | 'y') => boolean, sw: number, op: number, dash?: string) => (
		<g stroke={color} strokeWidth={sw} opacity={op * strength} strokeDasharray={dash} strokeLinecap="round">
			{xs.filter((x) => filter(x, 'x')).map((x) => <line key={`x${x}`} x1={x} y1={0} x2={x} y2={height} />)}
			{ys.filter((y) => filter(y, 'y')).map((y) => <line key={`y${y}`} x1={0} y1={y} x2={width} y2={y} />)}
		</g>
	);
	const dots = (filter: (x: number, y: number) => boolean, r: number, op: number) => (
		<g fill={color} opacity={op * strength}>
			{xs.flatMap((x) => ys.filter((y) => filter(x, y)).map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />))}
		</g>
	);

	return (
		<svg width={width} height={height} style={{position: 'absolute', left: 0, top: 0}}>
			{kind === 'lines' && lines(() => true, 2, 0.09)}
			{kind === 'dashed' && lines(() => true, 2.5, 0.13, '2 10')}
			{kind === 'dots' && dots(() => true, 4, 0.2)}
			{kind === 'layered' && (
				<>
					{lines((v, a) => !(a === 'x' ? isMajX(v) : isMajY(v)), 2, 0.2, '2 10')}
					{lines((v, a) => (a === 'x' ? isMajX(v) : isMajY(v)), 2, 0.2)}
					{dots((x, y) => isMajX(x) && isMajY(y), 6, 0.45)}
				</>
			)}
		</svg>
	);
};
