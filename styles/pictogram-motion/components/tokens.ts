// Pictogram Motion — design tokens. Values mirror style.md §2–§4.

export const CELL = 180; // grid cell in px (vertical: width/6, horizontal: height/6)

export type Tone5 = [string, string, string, string, string]; // darkest → lightest, [2] = base
export type HueName = 'cobalt' | 'vermilion' | 'emerald' | 'violet' | 'ink';

export const CREAM = '#F6F0E4';
export const INK = '#15171C';
export const WHITE = '#FFFFFF';
export const SUN = '#FFC21A'; // signal yellow: fills inside dark shapes and markers only, never a main shape on the ground

/** One plain ground for the whole film (style.md §3, since 0.7.0). */
export type GroundName = 'offwhite' | 'gray';
export const GROUNDS: Record<GroundName, string> = {offwhite: '#F4F1EA', gray: '#E3E3E0'};

/**
 * Vivid illustration hues ("Pop" set). A chapter = one main hue for its illustrations; the
 * ground never changes. tones: darkest → lightest, [2] = main. `accent` = the chapter's
 * contrasting second colour (≥ 3:1 on the ground, so it can carry a shape or a number).
 */
export const HUES: Record<HueName, {tones: Tone5; accent: string}> = {
	cobalt: {tones: ['#0B1A7A', '#1530C8', '#2747FF', '#7D8FFF', '#C9D0FF'], accent: '#FF3B1F'},
	vermilion: {tones: ['#7A1405', '#C42410', '#FF3B1F', '#FF8C75', '#FFD2C8'], accent: '#2747FF'},
	emerald: {tones: ['#004D33', '#007A52', '#00A060', '#5FD6A5', '#C2F2DD'], accent: '#FF2E7E'},
	violet: {tones: ['#2A0B7A', '#4A17C9', '#6C2BFF', '#A98BFF', '#DDD0FF'], accent: '#FF3B1F'},
	ink: {tones: ['#0A0B0E', '#15171C', '#262A33', '#4A505C', '#8A90A0'], accent: '#FF3B1F'},
};

export type Theme = {
	hue: HueName;
	tones: Tone5;
	bg: string; // the ground (knock-outs in pictograms show it)
	disc: string; // soft tint of the main hue: light surfaces that sit on the ground (bubbles)
	type: string; // main pictogram colour (vivid)
	gore: string; // pictogram second tone: ink details
	paper: string; // light fill inside pictograms (screens, empty cells)
	accent: string; // contrasting colour (brand-replaceable)
	sun: string; // signal yellow, inside dark shapes only
	ink: string; // captions, HUD
};

export const themeFor = (hue: HueName, accent?: string, ground: GroundName = 'offwhite'): Theme => {
	const {tones, accent: own} = HUES[hue];
	const bg = GROUNDS[ground];
	if (hue === 'ink') {
		return {hue, tones, bg, disc: '#D9D6CE', type: INK, gore: accent ?? own, paper: WHITE, accent: accent ?? own, sun: SUN, ink: INK};
	}
	return {hue, tones, bg, disc: tones[4], type: tones[2], gore: INK, paper: WHITE, accent: accent ?? own, sun: SUN, ink: INK};
};

/** Marker behind key words / tag chips: the main hue with white text; yellow with ink text on the ink chapter. */
export const markerFor = (theme: Theme) => (theme.hue === 'ink' ? {bg: SUN, fg: INK} : {bg: theme.type, fg: WHITE});

// ---- colour utils ----
const hex = (h: string) => {
	const n = parseInt(h.slice(1), 16);
	return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const mix = (a: string, b: string, t: number) => {
	const A = hex(a);
	const B = hex(b);
	const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
	return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};
const lum = (h: string) => {
	const [r, g, b] = hex(h).map((v) => {
		const s = v / 255;
		return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
	const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
	return (x + 0.05) / (y + 0.05);
};
/** Brand colour fills the accent role only if it stays readable (≥ 3:1) on the ground; else the chapter's own accent. */
export const resolveAccent = (brand?: string, ground: GroundName = 'offwhite') =>
	brand && contrast(brand, GROUNDS[ground]) >= 3 ? brand : undefined;

export const FONTS = {
	arabic: 'Alexandria',
	latin: 'Inter Tight',
	mono: 'DM Mono',
};
