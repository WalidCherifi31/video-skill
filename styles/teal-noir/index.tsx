// Engine entry of the style (src/contract.ts). Layout per format comes from the composition size.
import React from 'react';
import {defineStyle} from '../../src/contract';
import {TFilm, TealFilm} from './components/TealFilm';

export default defineStyle<TFilm>({
	name: 'teal-noir',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film}) => <TealFilm film={film} />,
});
