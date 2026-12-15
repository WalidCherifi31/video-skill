// Engine entry of the style (src/contract.ts).
import React from 'react';
import {defineStyle} from '../../src/contract';
import {type MFilm, MintFilm} from './components/MintFilm';

export type {MFilm};

export default defineStyle<MFilm>({
	name: 'mint-arch',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film}) => <MintFilm film={film} />,
});
