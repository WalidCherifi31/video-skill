import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import alexAr from '../assets/fonts/alexandria-arabic-900-normal.woff2';
import alexLat from '../assets/fonts/alexandria-latin-900-normal.woff2';
import interTight800 from '../assets/fonts/inter-tight-latin-800-normal.woff2';
import interTight900 from '../assets/fonts/inter-tight-latin-900-normal.woff2';
import dmMono400 from '../assets/fonts/dm-mono-latin-400-normal.woff2';
import dmMono500 from '../assets/fonts/dm-mono-latin-500-normal.woff2';

const AR_RANGE = 'U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC';
const LAT_RANGE = 'U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';

const faces = [
	new FontFace('Alexandria', `url(${alexAr}) format('woff2')`, {weight: '900', unicodeRange: AR_RANGE}),
	new FontFace('Alexandria', `url(${alexLat}) format('woff2')`, {weight: '900', unicodeRange: LAT_RANGE}),
	new FontFace('Inter Tight', `url(${interTight800}) format('woff2')`, {weight: '800'}),
	new FontFace('Inter Tight', `url(${interTight900}) format('woff2')`, {weight: '900'}),
	new FontFace('DM Mono', `url(${dmMono400}) format('woff2')`, {weight: '400'}),
	new FontFace('DM Mono', `url(${dmMono500}) format('woff2')`, {weight: '500'}),
];

const handle = delayRender('Loading Pictogram Motion fonts');
export const fontsReady: Promise<void> = Promise.all(faces.map((f) => f.load()))
	.then((loaded) => {
		loaded.forEach((f) => document.fonts.add(f));
		continueRender(handle);
	})
	.catch((err) => {
		console.error(err);
		continueRender(handle);
	});

/**
 * Re-render once fonts are in, so text fitting measures the real glyphs.
 * Holds the frame (delayRender) until the re-render with real fonts has committed.
 */
export const useFontsReady = () => {
	const [ready, setReady] = useState(false);
	const [handle] = useState(() => delayRender('Fitting text with loaded fonts'));
	useEffect(() => {
		let live = true;
		fontsReady.then(() => live && setReady(true));
		return () => {
			live = false;
		};
	}, []);
	useEffect(() => {
		if (ready) continueRender(handle);
	}, [ready, handle]);
	return ready;
};

let ctx: CanvasRenderingContext2D | null = null;
/** Width of `text` at 100px, measured with the loaded font (Arabic shaping included). */
export const measure100 = (text: string, family: string, weight: number) => {
	ctx = ctx ?? document.createElement('canvas').getContext('2d');
	if (!ctx) return text.length * 60;
	ctx.font = `${weight} 100px '${family}'`;
	return ctx.measureText(text).width;
};
