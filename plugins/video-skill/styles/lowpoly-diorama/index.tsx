// Engine entry of the style (src/contract.ts). Layout per format comes from the composition size.
import React from 'react';
import {defineStyle} from '../../src/contract';
import {LFilm, LowpolyFilm} from './components/LowpolyFilm';
import {Spike} from './components/Spike';
import {FontTest} from './components/FontTest';

export type {LFilm};

export default defineStyle<LFilm>({
	name: 'lowpoly-diorama',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film}) => (film.mode === 'fonts' ? <FontTest /> : film.mode === 'spike' ? <Spike /> : <LowpolyFilm film={film} />),
});
