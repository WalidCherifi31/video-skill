// Bundled fonts for Lowpoly Diorama (style.md §4): Cairo 500/700/800/900, OFL, from @fontsource.
// The film renders nothing until the faces are loaded, because 3D signs and phone screens are
// drawn into canvas textures once, and a canvas drawn before the font arrives keeps the fallback.
import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import ar5 from '../assets/fonts/cairo-arabic-500-normal.woff2';
import la5 from '../assets/fonts/cairo-latin-500-normal.woff2';
import ar7 from '../assets/fonts/cairo-arabic-700-normal.woff2';
import la7 from '../assets/fonts/cairo-latin-700-normal.woff2';
import ar8 from '../assets/fonts/cairo-arabic-800-normal.woff2';
import la8 from '../assets/fonts/cairo-latin-800-normal.woff2';
import ar9 from '../assets/fonts/cairo-arabic-900-normal.woff2';
import la9 from '../assets/fonts/cairo-latin-900-normal.woff2';

const AR = 'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC';
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';
export const FACE = 'LPCairo';

const pair = (ar: string, la: string, weight: string) => [
	new FontFace(FACE, `url(${ar}) format('woff2')`, {weight, unicodeRange: AR}),
	new FontFace(FACE, `url(${la}) format('woff2')`, {weight, unicodeRange: LAT}),
];
const faces = [...pair(ar5, la5, '500'), ...pair(ar7, la7, '700'), ...pair(ar8, la8, '800'), ...pair(ar9, la9, '900')];

let ready: Promise<void> | null = null;
const loadAll = () =>
	(ready ??= Promise.all(faces.map((f) => f.load().then((x) => document.fonts.add(x)))).then(() => undefined));

/** true once every face is loaded; holds the render until then. */
export const useFontsReady = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('lowpoly fonts'));
	useEffect(() => {
		loadAll().then(() => {
			setOk(true);
			continueRender(h);
		});
	}, [h]);
	return ok;
};
