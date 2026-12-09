// Brand kit: «دنتل كلينك» (Dental Clinic), the demo clinic named in the teal-noir pilot VO.
// No logo was supplied, so the mark is drawn in code once (DECISIONS.md: missing logo → SVG in code).
// The mark takes the video's accent colour; the name is set in the style's UI face.
import React from 'react';

export const TOOTH_PATH =
	'M30 12 C18 12 10 22 10 36 C10 52 18 60 22 74 C25 86 28 94 34 94 C41 94 41 76 50 76 C59 76 59 94 66 94 C72 94 75 86 78 74 C82 60 90 52 90 36 C90 22 82 12 70 12 C62 12 57 17 50 17 C43 17 38 12 30 12 Z';

/** Square mark: a tooth cut out of a rounded tile. */
export const DentalClinicMark: React.FC<{size: number; color: string; ink?: string}> = ({size, color, ink = '#101316'}) => (
	<svg width={size} height={size} viewBox="0 0 100 100">
		<rect x={2} y={2} width={96} height={96} rx={24} fill={color} />
		<g transform="translate(20 18) scale(0.6)">
			<path d={TOOTH_PATH} fill={ink} />
		</g>
	</svg>
);

export const DENTAL_CLINIC = {name: 'دنتل كلينك', Mark: DentalClinicMark};
