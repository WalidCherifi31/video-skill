// Engine entry of the style (src/contract.ts). `mode: 'spike'` renders the approved look test.
import React from 'react';
import {defineStyle} from '../../src/contract';
import {LookTest} from './components/LookTest';
import {type TFilm, ToonFilm} from './components/ToonFilm';

export type CFilm = TFilm;

export default defineStyle<CFilm>({
	name: 'cozy-toon',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film}) => (film.mode === 'spike' ? <LookTest /> : <ToonFilm film={film} />),
});
