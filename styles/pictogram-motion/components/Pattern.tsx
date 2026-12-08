// The core graphic: a square grid of discs, half-discs, quarter-discs and small
// motif cells, in five tones of one hue, with whole rows shifted sideways.
// Deterministic: placement uses remotion `random(seed)`, never Math.random.
import React from 'react';
import {random} from 'remotion';
import {CELL, Tone5, mix} from './tokens';

type CellKind = 'disc' | 'discInner' | 'half' | 'quarter' | 'motif' | 'empty';
type MotifKind = 'dots' | 'fish' | 'arcs' | 'checker' | 'sun' | 'crescent' | 'triangles';
const MOTIFS: MotifKind[] = ['dots', 'fish', 'arcs', 'checker', 'sun', 'crescent', 'triangles'];

type CellSpec = {kind: CellKind; motif: MotifKind; rot: number; a: string; b: string; cellBg: string};

const S = CELL;
const H = S / 2;

const Motif: React.FC<{kind: MotifKind; a: string; b: string}> = ({kind, a, b}) => {
	switch (kind) {
		case 'dots':
			return (
				<>
					{[0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => <circle key={`${i}${j}`} cx={30 + 60 * i} cy={30 + 60 * j} r={14} fill={a} />))}
				</>
			);
		case 'fish':
			return (
				<>
					{[60, 120, 180].flatMap((y, row) =>
						[0, 1, 2, 3].map((i) => {
							const cx = (row % 2 ? 0 : 30) + 60 * i;
							return <path key={`${row}-${i}`} d={`M ${cx - 30} ${y} A 30 30 0 0 1 ${cx + 30} ${y} Z`} fill={(row + i) % 2 ? a : b} />;
						}),
					)}
				</>
			);
		case 'arcs':
			return (
				<>
					{[150, 100, 50].map((r, i) => (
						<circle key={r} cx={0} cy={S} r={r} fill={i % 2 ? b : a} />
					))}
				</>
			);
		case 'checker':
			return (
				<>
					{[0, 1, 2, 3].flatMap((i) =>
						[0, 1, 2, 3].map((j) => ((i + j) % 2 ? <rect key={`${i}${j}`} x={i * 45} y={j * 45} width={45} height={45} fill={a} /> : null)),
					)}
				</>
			);
		case 'sun':
			return (
				<>
					<circle cx={H} cy={H} r={36} fill={a} />
					{Array.from({length: 8}).map((_, i) => {
						const t = (i * Math.PI) / 4;
						return (
							<line key={i} x1={H + Math.cos(t) * 54} y1={H + Math.sin(t) * 54} x2={H + Math.cos(t) * 74} y2={H + Math.sin(t) * 74}
								stroke={a} strokeWidth={14} strokeLinecap="round" />
						);
					})}
				</>
			);
		case 'crescent':
			return (
				<>
					<circle cx={H} cy={H} r={64} fill={a} />
					<circle cx={H + 30} cy={H - 22} r={56} fill={b} />
				</>
			);
		case 'triangles':
			return (
				<>
					{[0, 1, 2].flatMap((i) =>
						[0, 1, 2].map((j) => {
							const x = i * 60;
							const y = j * 60;
							return <path key={`${i}${j}`} d={`M ${x + 8} ${y + 52} L ${x + 30} ${y + 10} L ${x + 52} ${y + 52} Z`} fill={a} />;
						}),
					)}
				</>
			);
	}
};

const Cell: React.FC<{spec: CellSpec}> = ({spec}) => {
	const {kind, a, b, cellBg} = spec;
	let body: React.ReactNode = null;
	switch (kind) {
		case 'disc':
			body = <circle cx={H} cy={H} r={H} fill={a} />;
			break;
		case 'discInner':
			body = (
				<>
					<circle cx={H} cy={H} r={H} fill={a} />
					<circle cx={H} cy={H} r={H / 2} fill={b} />
				</>
			);
			break;
		case 'half':
			body = <path d={`M 0 ${S} A ${H} ${H} 0 0 1 ${S} ${S} Z`} fill={a} />;
			break;
		case 'quarter':
			body = <path d={`M 0 0 H ${S} A ${S} ${S} 0 0 1 0 ${S} Z`} fill={a} />;
			break;
		case 'motif':
			body = <Motif kind={spec.motif} a={a} b={b} />;
			break;
		case 'empty':
			body = null;
	}
	return (
		<>
			<rect width={S} height={S} fill={cellBg} />
			<g transform={`rotate(${spec.rot} ${H} ${H})`}>{body}</g>
		</>
	);
};

export type PatternProps = {
	width: number;
	height: number;
	tones: Tone5;
	/** colour that low-contrast tones are pulled toward (the card background) */
	base: string;
	contrast: 'low' | 'full';
	seed: string;
	/** px offset per row (negative = left). Rows wrap: the pattern is drawn 2 cells wider. */
	rowOffset?: (row: number) => number;
	x?: number;
	y?: number;
	style?: React.CSSProperties;
};

export const Pattern: React.FC<PatternProps> = ({width, height, tones, base, contrast, seed, rowOffset = () => 0, x = 0, y = 0, style}) => {
	const rows = Math.ceil(height / S);
	const tone = (i: number) => (contrast === 'full' ? tones[i] : mix(tones[i], base, 0.78));

	// The pattern is infinite: a cell's look depends only on (seed, row, absolute column),
	// so rows can slide any distance without jumps.
	const specAt = (r: number, c: number): CellSpec => {
		const k = `${seed}-${r}-${c}`;
		const p = random(`${k}-kind`);
		const kind: CellKind =
			p < 0.2 ? 'disc' : p < 0.32 ? 'discInner' : p < 0.48 ? 'half' : p < 0.6 ? 'quarter' : p < 0.92 ? 'motif' : 'empty';
		const pick = (salt: string, not: number[]) => {
			const opts = [0, 1, 2, 3, 4].filter((i) => !not.includes(i));
			return opts[Math.floor(random(`${k}-${salt}`) * opts.length)];
		};
		const bgI = pick('bg', []);
		const aI = pick('a', [bgI]);
		const bI = pick('b', [aI]);
		return {
			kind,
			motif: MOTIFS[Math.floor(random(`${k}-motif`) * MOTIFS.length)],
			rot: Math.floor(random(`${k}-rot`) * 4) * 90,
			a: tone(aI),
			b: tone(bI),
			cellBg: tone(bgI),
		};
	};

	return (
		<svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
			style={{position: 'absolute', left: x, top: y, overflow: 'hidden', ...style}}>
			{Array.from({length: rows}).map((_, r) => {
				const o = rowOffset(r);
				const c0 = Math.floor(-o / S) - 1;
				const c1 = Math.ceil((width - o) / S);
				const cells = [];
				for (let c = c0; c <= c1; c++) {
					cells.push(
						<svg key={c} x={c * S + o} y={r * S} width={S} height={S} overflow="hidden">
							<Cell spec={specAt(r, c)} />
						</svg>,
					);
				}
				return <g key={r}>{cells}</g>;
			})}
		</svg>
	);
};
