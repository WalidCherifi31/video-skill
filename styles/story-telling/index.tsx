// Engine entry of the style (src/contract.ts).
import React from 'react';
import {defineStyle} from '../../src/contract';
import {FontTest} from './components/FontTest';
import {Spike} from './components/Spike';
import {type SFilm, StoryFilm} from './components/StoryFilm';

export type {SFilm};

export default defineStyle<SFilm>({
	name: 'story-telling',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film}) => (film.mode === 'fonts' ? <FontTest /> : film.mode === 'spike' ? <Spike /> : <StoryFilm film={film} />),
});
