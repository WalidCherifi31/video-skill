// Engine entry of the style (src/contract.ts). Optional render props `grid` and `ground`
// override the film's own (used for look tests).
import React from 'react';
import {defineStyle} from '../../src/contract';
import {Film, FilmData} from './components/Film';
import type {GridKind} from './components/Grid';
import type {GroundName} from './components/tokens';

export default defineStyle<FilmData>({
	name: 'pictogram-motion',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film, format, grid, ground}) => (
		<Film film={{...film, ...(grid ? {grid: grid as GridKind} : {}), ...(ground ? {ground: ground as GroundName} : {})}} format={format} />
	),
});
