// Stage pieces: the sun disc with its single light sweep, the band assembly
// that brings pictograms in, and film grain.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';

const cleanId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '');

/** Large disc in a neighbouring tone, crossed by one faint light sweep (the only gradient). */
export const SunDisc: React.FC<{cx: number; cy: number; r: number; color: string; sweep: number; scale?: number}> = ({
	cx, cy, r, color, sweep, scale = 1,
}) => {
	const id = cleanId(useId());
	const rr = r * scale;
	// sweep: 0 → 1 moves a soft diagonal band across the disc
	const pos = -0.6 + sweep * 2.2;
	return (
		<svg style={{position: 'absolute', left: cx - r, top: cy - r, overflow: 'visible'}} width={r * 2} height={r * 2}>
			<defs>
				<clipPath id={`clip${id}`}>
					<circle cx={r} cy={r} r={rr} />
				</clipPath>
				<linearGradient id={`sw${id}`} x1="0" y1="0" x2="1" y2="1">
					<stop offset={Math.max(0, pos - 0.18)} stopColor="#fff" stopOpacity={0} />
					<stop offset={Math.min(1, Math.max(0, pos))} stopColor="#fff" stopOpacity={0.14} />
					<stop offset={Math.min(1, pos + 0.18)} stopColor="#fff" stopOpacity={0} />
				</linearGradient>
			</defs>
			<circle cx={r} cy={r} r={rr} fill={color} />
			<rect width={r * 2} height={r * 2} fill={`url(#sw${id})`} clipPath={`url(#clip${id})`} />
		</svg>
	);
};

/**
 * Pictogram assembly: the drawing arrives as horizontal bands sliding into
 * register from alternating sides (style.md §7). progress 1 = at rest.
 */
export const BandAssemble: React.FC<{
	size: number; // rendered px of the 600-unit viewBox
	progress: number;
	bands?: number;
	children: React.ReactNode;
}> = ({size, progress, bands = 6, children}) => {
	const id = cleanId(useId());
	const V = 600;
	const bh = V / bands;
	const stagger = 0.07;
	const span = 1 - stagger * (bands - 1);
	const ps = Array.from({length: bands}).map((_, i) => Math.min(1, Math.max(0, (progress - i * stagger) / span)));
	const atRest = ps.every((p) => p >= 0.999);
	return (
		<svg width={size} height={size} viewBox={`0 0 ${V} ${V}`} style={{overflow: 'visible'}}>
			{atRest ? (
				children
			) : (
				<>
					<defs>
						{ps.map((_, i) => (
							<clipPath key={i} id={`b${id}${i}`}>
								<rect x={-V} y={i * bh - 0.5} width={V * 3} height={bh + 1} />
							</clipPath>
						))}
					</defs>
					{ps.map((p, i) => (
						<g key={i} clipPath={`url(#b${id}${i})`}>
							<g transform={`translate(${(1 - p) * (i % 2 ? 1 : -1) * 760} 0)`}>{children}</g>
						</g>
					))}
				</>
			)}
		</svg>
	);
};

/** Light grain over the whole frame; re-seeded every frame. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.07}) => {
	const frame = useCurrentFrame();
	const id = cleanId(useId());
	return (
		<svg style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity, pointerEvents: 'none'}} width="100%" height="100%">
			<filter id={`g${id}`}>
				<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 97} stitchTiles="stitch" />
				<feColorMatrix type="saturate" values="0" />
			</filter>
			<rect width="100%" height="100%" filter={`url(#g${id})`} />
		</svg>
	);
};
