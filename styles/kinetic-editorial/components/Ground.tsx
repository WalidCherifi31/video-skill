// Ground (style.md §3): white or light-gray paper, a fine square grid, wide soft arcs.
// On white the grid fades out towards the edges and lime quarter-arcs sit in two corners.
import React from 'react';
import {C, GROUND, GroundName} from './tokens';

export const Ground: React.FC<{width: number; height: number; kind: GroundName; t: number; seed?: number}> = ({width, height, kind, t, seed = 0}) => {
	const base = Math.min(width, height); // decorations scale with the short side (vertical: = width)
	const step = Math.round(base / 16.6); // 65 px at 1080
	const lines: React.ReactNode[] = [];
	for (let x = (width % step) / 2; x <= width; x += step) lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={height} />);
	for (let y = (height % step) / 2; y <= height; y += step) lines.push(<line key={`y${y}`} x1={0} y1={y} x2={width} y2={y} />);
	const white = kind === 'white';
	// slow drift of the big arcs (one turn of a few degrees over a scene)
	const rot = (seed % 2 ? 1 : -1) * (6 + t * 2.2);
	const R = base * 1.05;
	return (
		<svg width={width} height={height} style={{position: 'absolute', left: 0, top: 0}}>
			<defs>
				<radialGradient id="ke-fade" cx="50%" cy="45%" r="60%">
					<stop offset="0.55" stopColor="#fff" stopOpacity={1} />
					<stop offset="1" stopColor="#fff" stopOpacity={0.15} />
				</radialGradient>
				<mask id="ke-grid-mask">
					<rect width={width} height={height} fill={white ? 'url(#ke-fade)' : '#fff'} />
				</mask>
			</defs>
			<rect width={width} height={height} fill={GROUND[kind]} />
			<g stroke="#000" strokeOpacity={white ? 0.06 : 0.055} strokeWidth={1.6} mask="url(#ke-grid-mask)">
				{lines}
			</g>
			{/* wide soft arcs */}
			<g transform={`rotate(${rot} ${width * 0.5} ${height * 0.5})`} fill="none" stroke="#000" strokeOpacity={white ? 0.05 : 0.045} strokeWidth={base * 0.075} strokeLinecap="round">
				<path d={`M ${width * 0.5 - base * 0.7} ${height * 0.72} A ${R} ${R} 0 0 0 ${width * 0.5 + base * 0.38} ${-height * 0.05}`} />
			</g>
			{white && (
				<g fill="none" stroke={C.lime} strokeWidth={base * 0.07}>
					<circle cx={-base * 0.06} cy={-base * 0.06} r={base * 0.2} />
					<circle cx={width + base * 0.06} cy={height + base * 0.06} r={base * 0.2} />
				</g>
			)}
		</svg>
	);
};
