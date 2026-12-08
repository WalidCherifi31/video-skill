// Engine entry of the style (src/contract.ts). Layout per format comes from the composition size.
import React from 'react';
import {defineStyle} from '../../src/contract';
import {KFilm, KineticFilm} from './components/KineticFilm';

export default defineStyle<KFilm>({
	name: 'kinetic-editorial',
	fps: 30,
	formats: ['vertical', 'horizontal'],
	Component: ({film}) => <KineticFilm film={film} />,
});
