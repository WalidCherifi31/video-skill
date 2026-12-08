// DENTAL N — brand mark redrawn as SVG from logo.jpg (line tooth forming an "n").
// The "SLOGAN" placeholder of the source file is dropped.
import React from 'react';

export const BRAND = {
	name: 'DENTAL N',
	colors: {ink: '#1B2530'}, // the logo is single-colour ink: no brand colour → style accent applies
};

/** The tooth mark alone, drawn in a 200×200 box. */
export const DentalNMark: React.FC<{color: string; strokeWidth?: number; draw?: number}> = ({color, strokeWidth = 11, draw = 1}) => {
	const common = {
		fill: 'none',
		stroke: color,
		strokeWidth,
		strokeLinecap: 'round' as const,
		strokeLinejoin: 'round' as const,
		pathLength: 1,
		strokeDasharray: 1,
		strokeDashoffset: 1 - draw,
	};
	return (
		<>
			{/* left lobe: outer contour up and over, then the inner leg of the "n" */}
			<path d="M 52 172 C 30 136 22 96 34 70 C 44 48 70 44 84 58 C 94 68 96 82 94 96" {...common} />
			<path d="M 92 104 C 84 128 78 152 74 176" {...common} />
			{/* right lobe: from the centre notch over the top and down to the root tip */}
			<path d="M 104 46 C 126 26 166 28 174 62 C 182 98 156 142 120 178" {...common} />
		</>
	);
};

/** Mark + wordmark, centred in a 600×600 box (for pictogram stages and tiles). */
export const DentalNLogo: React.FC<{color: string; draw?: number}> = ({color, draw = 1}) => (
	<>
		<g transform="translate(170 36) scale(1.3)">
			<DentalNMark color={color} draw={draw} />
		</g>
		<text x={300} y={392} textAnchor="middle" fill={color} opacity={draw}
			style={{fontFamily: "'Inter Tight'", fontWeight: 800, fontSize: 64, letterSpacing: '0.16em'}}>
			DENTAL N
		</text>
	</>
);
