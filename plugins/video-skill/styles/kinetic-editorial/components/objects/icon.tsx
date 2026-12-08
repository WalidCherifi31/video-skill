// Icons8 object (style.md §6): used ONLY for a subject the code library does not have.
// Set: Icons8 "Liquid Glass Color" (platform `liquid-glass-color`), free 512 px PNG, kept in the
// video's `icons/` folder with its Icons8 id in `icons/manifest.json`. The icon gets the same
// treatment as a code object (600 box, soft drop shadow, pop, idle drift from the scene) and can
// carry the style's code overlays on its word: a slash (`slashAt`) or a soft glow pulse (`glowAt`).
import React from 'react';
import {Img} from 'remotion';
import {C} from '../tokens';
import type {ObjProps} from './index';

const eo = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

export const IconObject: React.FC<ObjProps> = ({t, at, src}) => {
	if (!src) return null;
	const slash = at.slashAt !== undefined ? eo((t - at.slashAt) / 0.25) : 0;
	const g = at.glowAt !== undefined && t > at.glowAt ? Math.exp(-(t - at.glowAt) * 2.2) : 0;
	return (
		<div style={{position: 'relative', width: '100%', height: '100%'}}>
			{g > 0 && (
				<div style={{position: 'absolute', inset: '12%', borderRadius: '50%', background: C.lime, opacity: 0.55 * g, filter: 'blur(40px)', transform: `scale(${1 + (1 - g) * 0.25})`}} />
			)}
			{/* 512 px art drawn in the 600 box at 86 %, so it is never upscaled much */}
			<Img src={src} style={{position: 'absolute', left: '7%', top: '7%', width: '86%', height: '86%', objectFit: 'contain', filter: 'drop-shadow(10px 16px 14px rgba(0,0,0,0.22))'}} />
			{slash > 0 && (
				<svg viewBox="0 0 600 600" width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					<line x1={100} y1={100} x2={100 + 400 * slash} y2={100 + 400 * slash} stroke={C.redOrange} strokeWidth={30} strokeLinecap="round" />
				</svg>
			)}
		</div>
	);
};
