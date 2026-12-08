// Arc captions (style.md §5, since 0.8.0): the whole voice-over sits on one wheel of words.
// The words are laid along a circle; the wheel turns so that each word reaches the TOP of the
// arc (upright, perpendicular to the radius) exactly on its spoken onset, where it wears the
// marker highlight. Words still to come wait down the arc on the reading side's far end
// (left in RTL), spoken words leave down the other side. One wheel for the whole film, so it
// never resets at a scene change (the film never cuts either).
import React from 'react';
import {FONTS, Theme, markerFor} from './tokens';
import {measure100, useFontsReady} from './fonts';
import type {CaptionWord} from './Caption';
import type {Format} from './Card';

const HARD_BREAK = /[.؟?!…]$/;
/** Display form: drop the sentence dot and the ellipsis; keep ؟ ، and «». */
const show = (s: string) => s.replace(/[.…]+$/, '');

/** Wheel geometry per format. `apex` = centre of the top word; the circle's centre is `r` below it. */
export const arcGeometry = (format: Format, dir: 'rtl' | 'ltr', width: number) =>
	format === 'vertical'
		? {cx: width / 2, apexY: 1330, r: 660, fontSize: 92, maxAngle: 62, tag: {x: width / 2, y: 1510}}
		: {cx: dir === 'rtl' ? 1434 : width - 1434, apexY: 440, r: 680, fontSize: 64, maxAngle: 40, tag: {x: dir === 'rtl' ? 1434 : width - 1434, y: 600}};

const easeInOutCubic = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** Seconds the wheel takes to bring the next word to the top (it arrives ON the onset). */
const TURN = 0.24;

export const ArcCaption: React.FC<{
	words: CaptionWord[];
	time: number;
	format: Format;
	dir: 'rtl' | 'ltr';
	width: number;
	/** theme of the scene on screen now: ink for the words, marker from its hue */
	theme: Theme;
}> = ({words, time, format, dir, width, theme}) => {
	const ready = useFontsReady();
	if (!words.length) return null;
	const g = arcGeometry(format, dir, width);
	const fs = g.fontSize;
	const space = 0.42 * fs;
	const sentenceGap = 1.3 * fs;

	// arc-length position of each word's centre along the wheel
	const widths = words.map((w) => (ready ? measure100(show(w.text), FONTS.arabic, 900) : show(w.text).length * 55) * (fs / 100));
	const pos: number[] = [];
	let s = 0;
	words.forEach((w, i) => {
		if (i > 0) s += widths[i - 1] / 2 + (HARD_BREAK.test(words[i - 1].text) ? sentenceGap : space) + widths[i] / 2;
		pos.push(s);
	});

	// which word is current, and where the wheel stands
	let cur = 0;
	words.forEach((w, i) => {
		if (time >= w.t - TURN) cur = i;
	});
	let S = pos[cur];
	if (cur > 0) {
		const t0 = words[cur].t;
		const dur = Math.min(TURN, 0.85 * (t0 - words[cur - 1].t));
		const k = easeInOutCubic(clamp01((time - (t0 - dur)) / dur));
		S = pos[cur - 1] + (pos[cur] - pos[cur - 1]) * k;
	}
	const spokenIdx = words.reduce((a, w, i) => (time >= w.t - 0.03 ? i : a), -1);
	const marker = markerFor(theme);
	const side = dir === 'rtl' ? -1 : 1; // where words still to come wait: left in RTL
	const maxRad = (g.maxAngle * Math.PI) / 180;

	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none'}}>
			{words.map((w, i) => {
				const a = (pos[i] - S) / g.r; // radians from the top, + = still to come
				if (Math.abs(a) > maxRad + 0.3) return null;
				const x = g.cx + side * g.r * Math.sin(a);
				const y = g.apexY + g.r * (1 - Math.cos(a));
				const rot = (side * a * 180) / Math.PI;
				const fade = clamp01(1 - Math.pow(Math.abs(a) / maxRad, 3));
				// highlight on the word's onset, held while it is the last spoken word
				const on = i === spokenIdx ? clamp01((time - (w.t - 0.03)) / 0.08) : 0;
				const base = i <= spokenIdx ? 0.55 : 0.3;
				const opacity = fade * (base + (1 - base) * on);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x,
							top: y,
							transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${1 + 0.08 * on})`,
							fontFamily: `'${FONTS.arabic}', '${FONTS.latin}'`,
							fontWeight: 900,
							fontSize: fs,
							lineHeight: 1.3,
							whiteSpace: 'nowrap',
							direction: dir,
							opacity,
							color: on > 0.5 ? marker.fg : theme.ink,
							padding: `0 ${fs * 0.16}px`,
							borderRadius: fs * 0.2,
							background: on > 0 ? hexAlpha(marker.bg, on) : 'transparent',
						}}
					>
						{show(w.text)}
					</div>
				);
			})}
		</div>
	);
};

const hexAlpha = (h: string, a: number) => {
	const n = parseInt(h.slice(1), 16);
	return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};
