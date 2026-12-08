// Bundled fonts for Kinetic Editorial (style.md §4). All OFL, from @fontsource.
import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import alexAr from '../assets/fonts/alexandria-arabic-900-normal.woff2';
import alexLat from '../assets/fonts/alexandria-latin-900-normal.woff2';
import lalezarAr from '../assets/fonts/lalezar-arabic-400-normal.woff2';
import lalezarLat from '../assets/fonts/lalezar-latin-400-normal.woff2';
import amiriArIt from '../assets/fonts/amiri-arabic-700-italic.woff2';
import amiriLatIt from '../assets/fonts/amiri-latin-700-italic.woff2';
import amiriAr from '../assets/fonts/amiri-arabic-700-normal.woff2';
import ruqaaAr from '../assets/fonts/aref-ruqaa-arabic-700-normal.woff2';
import unbounded from '../assets/fonts/unbounded-latin-800-normal.woff2';

const AR = 'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC';
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';

const faces = [
	new FontFace('Alexandria', `url(${alexAr}) format('woff2')`, {weight: '900', unicodeRange: AR}),
	new FontFace('Alexandria', `url(${alexLat}) format('woff2')`, {weight: '900', unicodeRange: LAT}),
	new FontFace('Lalezar', `url(${lalezarAr}) format('woff2')`, {weight: '400', unicodeRange: AR}),
	new FontFace('Lalezar', `url(${lalezarLat}) format('woff2')`, {weight: '400', unicodeRange: LAT}),
	new FontFace('Amiri', `url(${amiriArIt}) format('woff2')`, {weight: '700', style: 'italic', unicodeRange: AR}),
	new FontFace('Amiri', `url(${amiriLatIt}) format('woff2')`, {weight: '700', style: 'italic', unicodeRange: LAT}),
	new FontFace('Amiri', `url(${amiriAr}) format('woff2')`, {weight: '700', style: 'normal', unicodeRange: AR}),
	new FontFace('Aref Ruqaa', `url(${ruqaaAr}) format('woff2')`, {weight: '700', unicodeRange: AR}),
	new FontFace('Unbounded', `url(${unbounded}) format('woff2')`, {weight: '800'}),
];

const handle = delayRender('Loading Kinetic Editorial fonts');
const ready: Promise<void> = Promise.all(faces.map((f) => f.load()))
	.then((loaded) => {
		loaded.forEach((f) => document.fonts.add(f));
		continueRender(handle);
	})
	.catch((err) => {
		console.error(err);
		continueRender(handle);
	});

export const useKineticFonts = () => {
	const [ok, setOk] = useState(false);
	const [h] = useState(() => delayRender('Kinetic Editorial: wait for fonts'));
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
