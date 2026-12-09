// Teal Noir ground (style.md §1, §3): charcoal lit from the top-left, a fine square grid,
// thin 45° light streaks (rising to the right) with small dots travelling along them, and one
// fat translucent bar. Decorations scale with the frame's short side. `flash` (0–1) brightens
// the grid for the grid flash after a teal wipe (§8).
import React from 'react';
import {C} from './tokens';

export const Ground: React.FC<{width: number; height: number; t: number; flash?: number; seed?: number}> = ({width, height, t, flash = 0, seed = 0}) => {
	const u = Math.min(width, height) / 1080;
	const step = 125 * u;
	const drift = (t * 6 * u) % step; // the grid slides very slowly down-right
	const cols = Math.ceil(width / step) + 2;
	const rows = Math.ceil(height / step) + 2;
	const gridA = 0.05 + 0.3 * flash;
	// streaks: lines from bottom-left to top-right, x offset at the bottom edge
	const span = width + height;
	const streakX = [0.08, 0.34, 0.63, 0.9].map((p, i) => ((p + seed * 0.13 + i * 0.01) % 1) * span - height * 0.5 + t * 4 * u);
	const dotOn = [1, 2];
	return (
		<svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', inset: 0}}>
			<defs>
				<radialGradient id="tn-ground" cx="0" cy="0" r="1.25" gradientUnits="objectBoundingBox">
					<stop offset="0" stopColor={C.groundLight} />
					<stop offset="0.55" stopColor="#2B2F33" />
					<stop offset="1" stopColor={C.groundDark} />
				</radialGradient>
				<radialGradient id="tn-vig" cx="0.45" cy="0.45" r="0.75">
					<stop offset="0.6" stopColor="#000" stopOpacity="0" />
					<stop offset="1" stopColor="#000" stopOpacity="0.35" />
				</radialGradient>
			</defs>
			<rect width={width} height={height} fill="url(#tn-ground)" />
			<g stroke="#FFFFFF" strokeOpacity={gridA} strokeWidth={1.4 * u}>
				{Array.from({length: cols}, (_, i) => {
					const x = -step + i * step + drift;
					return <line key={`c${i}`} x1={x} y1={0} x2={x} y2={height} />;
				})}
				{Array.from({length: rows}, (_, i) => {
					const y = -step + i * step + drift;
					return <line key={`r${i}`} x1={0} y1={y} x2={width} y2={y} />;
				})}
			</g>
			<g stroke="#FFFFFF" strokeOpacity={0.11} strokeWidth={2.2 * u}>
				{streakX.map((x, i) => (
					<line key={`s${i}`} x1={x} y1={height} x2={x + height} y2={0} />
				))}
			</g>
			{dotOn.map((k, i) => {
				const p = ((t * 0.07 + i * 0.45 + seed * 0.2) % 1 + 1) % 1;
				const x = streakX[k] + height * p;
				const y = height * (1 - p);
				return <circle key={`d${i}`} cx={x} cy={y} r={7 * u} fill="#FFFFFF" fillOpacity={0.4} />;
			})}
			{/* one fat translucent bar along the streak direction */}
			<g transform={`translate(${width * (0.18 + (seed % 3) * 0.28)} ${height * 0.3 + Math.sin(t * 0.4) * 10 * u}) rotate(-45)`}>
				<rect x={-260 * u} y={-26 * u} width={520 * u} height={52 * u} rx={26 * u} fill="#FFFFFF" fillOpacity={0.06} />
			</g>
			<rect width={width} height={height} fill="url(#tn-vig)" />
		</svg>
	);
};
