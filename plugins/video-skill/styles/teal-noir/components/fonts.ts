// Bundled fonts for Teal Noir (style.md §4). All OFL, from @fontsource.
import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import cairoAr5 from '../assets/fonts/cairo-arabic-500-normal.woff2';
import cairoLat5 from '../assets/fonts/cairo-latin-500-normal.woff2';
import cairoAr7 from '../assets/fonts/cairo-arabic-700-normal.woff2';
import cairoLat7 from '../assets/fonts/cairo-latin-700-normal.woff2';
import cairoAr8 from '../assets/fonts/cairo-arabic-800-normal.woff2';
import cairoLat8 from '../assets/fonts/cairo-latin-800-normal.woff2';
import cairoAr9 from '../assets/fonts/cairo-arabic-900-normal.woff2';
import cairoLat9 from '../assets/fonts/cairo-latin-900-normal.woff2';
import amiriArIt from '../assets/fonts/amiri-arabic-700-italic.woff2';
import amiriLatIt from '../assets/fonts/amiri-latin-700-italic.woff2';

const AR = 'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC';
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';

const cairo = (ar: string, lat: string, weight: string) => [
	new FontFace('Cairo', `url(${ar}) format('woff2')`, {weight, unicodeRange: AR}),
	new FontFace('Cairo', `url(${lat}) format('woff2')`, {weight, unicodeRange: LAT}),
];
const faces = [
	...cairo(cairoAr5, cairoLat5, '500'),
	...cairo(cairoAr7, cairoLat7, '700'),
	...cairo(cairoAr8, cairoLat8, '800'),
	...cairo(cairoAr9, cairoLat9, '900'),
	new FontFace('Amiri', `url(${amiriArIt}) format('woff2')`, {weight: '700', style: 'italic', unicodeRange: AR}),
	new FontFace('Amiri', `url(${amiriLatIt}) format('woff2')`, {weight: '700', style: 'italic', unicodeRange: LAT}),
];

const handle = delayRender('Loading Teal Noir fonts');
const ready: Promise<void> = Promise.all(faces.map((f) => f.load()))
	.then((loaded) => {
		loaded.forEach((f) => document.fonts.add(f));
		continueRender(handle);
	})
	.catch((err) => {
		console.error(err);
		continueRender(handle);
	});

export const useTealFonts = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('Teal Noir: wait for fonts'));
	useEffect(() => {
		let live = true;
		ready.then(() => live && setOk(true));
		return () => {
			live = false;
		};
	}, []);
	useEffect(() => {
		if (ok) continueRender(h);
	}, [ok, h]);
	return ok;
};
