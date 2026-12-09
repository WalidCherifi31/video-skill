// A Teal Noir film: scenes on the VO timeline (style.md §2, §5–§8).
// Vertical layout: headline block at the top on the reading side (under the corner bracket), the
// ghost word at mid-height, the hero object centred, the caption line low in the frame.
// Keyframe stage: scenes change by cut; the §8 transitions are built in the motion phase
// (each scene already records the kind it will use).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Ground} from './Ground';
import {Bracket, CaptionLine, GhostWord, Headline, Line, Word, captionChunks, easeOut} from './Type';
import type {BrandKit} from './objects';
import {OBJECTS} from './objects/registry';
import {Satellite} from './objects/ui';
import {useTealFonts} from './fonts';
import {planTCues, type TSoundBook} from './sfx';

export type TTransition = 'whip' | 'slide' | 'tealWipe' | 'mosaic' | 'textWhip' | 'zoom' | 'fly' | 'scatter';
export type TSat = {
	name: string;
	/** px from the reading-side edge (vertical frame units; mirrored for LTR) */
	x: number;
	/** px from the top */
	y: number;
	size?: number;
	/** s after the scene start when it pops in (default staggered from 0.35 s) */
	at?: number;
	rot?: number;
};
export type TScene = {
	id: string;
	/** caption index of the scene's first spoken word */
	first: number;
	/** how this scene comes in (motion phase) */
	transition?: TTransition;
	head: Line[];
	/** word index shown as the ghost word, or a text */
	ghost?: number | string;
	object?: {name: string; at?: Record<string, number>; enter?: 'drop' | 'rise' | 'pop' | 'slide'; dy?: number};
	satellites?: TSat[];
	/** corner bracket: top of the reading side (default) or bottom of the far side */
	bracket?: 'top' | 'bottom' | 'none';
};
export type TFilm = {
	id: string;
	durationSec: number;
	dir: 'rtl' | 'ltr';
	voiceOver?: string;
	words: Word[];
	scenes: TScene[];
	brand?: BrandKit;
	/** this video's sounds by role (style.md §11; roles in sfx.ts) */
	sound?: TSoundBook;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const SceneLayer: React.FC<{film: TFilm; sc: TScene; time: number; t: number; width: number; height: number}> = ({film, sc, time, t, width, height}) => {
	const rtl = film.dir === 'rtl';
	const side = rtl ? 'right' : 'left';
	const far = rtl ? 'left' : 'right';
	const horizontal = width > height;
	const S = horizontal ? 0.8 : width / 1080;
	const stageX = rtl ? 560 : width - 560;
	const L = horizontal
		? {pad: 120, colW: 760, head: 200, obj: {cx: stageX, top: 110, size: 760}, ghost: 330}
		: {pad: 80, colW: width - 160, head: 175, obj: {cx: width / 2, top: 520 + (sc.object?.dy ?? 0), size: 920}, ghost: 720};
	const Obj = sc.object ? OBJECTS[sc.object.name] : undefined;
	// entrance (§7)
	const e = easeOut((t - 0.02) / 0.42);
	const enter = sc.object?.enter ?? 'pop';
	let objT = '';
	let objF: string | undefined;
	if (enter === 'drop') {
		objT = `translateY(${-(1 - e) * height * 0.7}px)`;
		objF = e < 1 ? `blur(${(1 - e) * 26}px)` : undefined;
	} else if (enter === 'rise') objT = `translateY(${(1 - e) * 220 * S}px)`;
	else if (enter === 'slide') {
		// along the streaks, in from the top of the reading side (the old scene left towards the bottom far side)
		const d = rtl ? 1 : -1;
		objT = `translate(${d * (1 - e) * width * 0.6}px, ${-(1 - e) * height * 0.35}px)`;
		objF = e < 1 ? `blur(${(1 - e) * 20}px)` : undefined;
	} else {
		const p = Math.min(1, Math.max(0, (t - 0.05) / 0.4));
		const back = p >= 1 ? 1 : 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2);
		objT = `scale(${back})`;
	}
	const objOpacity = interpolate(t, [0, 0.12], [0, 1], clamp);
	// idle drift (§7)
	const driftY = Math.sin(t * 1.4) * 7 * S;
	const driftR = Math.sin(t * 0.9 + 1) * 0.8;
	const ghostText = sc.ghost === undefined ? undefined : typeof sc.ghost === 'number' ? film.words[sc.ghost].text : sc.ghost;
	const bracket = sc.bracket ?? 'top';
	// camera (§10): a slow push-in over the scene
	const push = 1 + 0.035 * eio(Math.min(1, t / 5));
	return (
		<AbsoluteFill style={{transform: `scale(${push})`}}>
			{ghostText && (
				<div style={{position: 'absolute', top: L.ghost * (horizontal ? 1 : S), left: horizontal ? L.obj.cx - 500 : 0}}>
					<GhostWord text={ghostText} t={t} width={horizontal ? 1000 : width} S={S} />
				</div>
			)}
			{Obj && (
				<div style={{position: 'absolute', left: L.obj.cx - L.obj.size / 2, top: L.obj.top, width: L.obj.size, height: L.obj.size, opacity: objOpacity, transform: objT, filter: objF}}>
					<div style={{width: '100%', height: '100%', transform: `translateY(${driftY}px) rotate(${driftR}deg)`, ['--obj' as string]: `${L.obj.size}px`}}>
						<Obj t={t} at={sc.object?.at ?? {}} uid={`tn${sc.id}`} brand={film.brand} />
					</div>
				</div>
			)}
			{(sc.satellites ?? []).map((s, k) => {
				const at = s.at ?? 0.35 + k * 0.12;
				const p = Math.min(1, Math.max(0, (t - at) / 0.35));
				const size = (s.size ?? 90) * S;
				const fy = Math.sin(t * 1.3 + k * 1.7) * 6 * S;
				// satellites are placed in vertical-frame units; in horizontal they keep their place
				// relative to the object box (vertical box: 920 px from x 80, y 520 + dy)
				let sx = s.x * S;
				let sy = s.y * S;
				if (horizontal) {
					const rx = (s.x - 80) / 920;
					const ry = (s.y - 520 - (sc.object?.dy ?? 0)) / 920;
					const edge = rtl ? width - (L.obj.cx + L.obj.size / 2) : L.obj.cx - L.obj.size / 2;
					sx = edge + rx * L.obj.size;
					sy = L.obj.top + ry * L.obj.size;
				}
				return (
					<div key={k} style={{position: 'absolute', [side]: sx - size / 2, top: sy - size / 2 + fy}}>
						<Satellite name={s.name} size={size} p={p} rot={(s.rot ?? 0) * (rtl ? 1 : -1)} />
					</div>
				);
			})}
			{bracket !== 'none' && (
				<div style={{position: 'absolute', top: bracket === 'top' ? 62 * S : undefined, bottom: bracket === 'bottom' ? 330 * S : undefined, [bracket === 'top' ? side : far]: 70 * S}}>
					<Bracket corner={bracket === 'top' ? (rtl ? 'tr' : 'tl') : rtl ? 'bl' : 'br'} t={t} S={S} />
				</div>
			)}
			<div style={{position: 'absolute', top: horizontal ? L.obj.top : L.head * S, height: horizontal ? L.obj.size : undefined, alignItems: horizontal ? 'center' : undefined, [side]: L.pad, width: L.colW, display: 'flex', direction: film.dir}}>
				<Headline lines={sc.head} words={film.words} time={time} dir={film.dir} S={S} maxWidth={L.colW} />
			</div>
		</AbsoluteFill>
	);
};

/** Transition windows (s): the change starts `lead` before the next scene's first word and lasts `dur` (style.md §8). */
export const TT: Record<TTransition, {lead: number; dur: number}> = {
	whip: {lead: 0.1, dur: 0.24},
	textWhip: {lead: 0.1, dur: 0.24},
	slide: {lead: 0.18, dur: 0.36},
	tealWipe: {lead: 0.3, dur: 0.62},
	mosaic: {lead: 0.22, dur: 0.48},
	zoom: {lead: 0.32, dur: 0.62},
	fly: {lead: 0.24, dur: 0.48},
	scatter: {lead: 0.3, dur: 0.56},
};
const kindOf = (sc: TScene): TTransition => sc.transition ?? 'whip';
const eio = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** The teal shape wipe: a long chevron band sweeping across in the reading direction; it covers the frame at the change. */
const TealWipe: React.FC<{p: number; width: number; height: number; rtl: boolean}> = ({p, width: w, height: h, rtl}) => {
	const len = 3 * w;
	const tip = 0.4 * w;
	const xL = w - 4.1 * w * p; // left edge of the band (RTL: moves right → left)
	const band = (x: number, l: number, color: string, op: number) => (
		<path d={`M${x} ${h / 2} L${x + tip} 0 H${x + l} L${x + l - tip} ${h / 2} L${x + l} ${h} H${x + tip} Z`} fill={color} opacity={op} />
	);
	return (
		<svg width={w} height={h} style={{position: 'absolute', inset: 0, transform: rtl ? undefined : 'scaleX(-1)'}}>
			{band(xL - 0.25 * w, 0.5 * w, '#65DDD5', 0.9)}
			{band(xL, len, '#43CBC5', 1)}
		</svg>
	);
};

/** The block-mosaic wipe: teal blocks cover the frame in a stepped order, then clear the same way. */
const Mosaic: React.FC<{time: number; T: number; lead: number; out: number; width: number; height: number}> = ({time, T, lead, out, width: w, height: h}) => {
	const cols = w > h ? 10 : 6;
	const rows = w > h ? 6 : 10;
	const bw = w / cols;
	const bh = h / rows;
	const tones = ['#43CBC5', '#3BB8B2', '#65DDD5'];
	const cells = [];
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++) {
			const d1 = (((c * 7 + r * 3) % 10) / 10) * lead * 0.8;
			const d2 = (((c * 3 + r * 7) % 10) / 10) * out;
			const on = time >= T - lead + d1 && time < T + d2 + 0.03;
			if (on) cells.push(<rect key={`${r}-${c}`} x={c * bw - 0.5} y={r * bh - 0.5} width={bw + 1} height={bh + 1} fill={tones[(r + c) % 3]} />);
		}
	return (
		<svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
			{cells}
		</svg>
	);
};

export const TealFilm: React.FC<{film: TFilm}> = ({film}) => {
	const frame = useCurrentFrame();
	const {fps, width, height, durationInFrames} = useVideoConfig();
	const fontsReady = useTealFonts();
	const time = frame / fps;
	const horizontal = width > height;
	const rtl = film.dir === 'rtl';
	const S = horizontal ? 0.8 : width / 1080;
	const startOf = (i: number) => (film.scenes[i].first === 0 ? 0 : film.words[film.scenes[i].first].t);
	let idx = 0;
	film.scenes.forEach((_, i) => {
		if (time >= startOf(i)) idx = i;
	});
	const chunks = React.useMemo(
		() => captionChunks(film.words, film.scenes.map((s) => s.first), S, horizontal ? 1500 : width - 200),
		// fonts must be loaded before measuring; useTealFonts delays the render until they are
		[film, S, horizontal, width, fontsReady],
	);
	// the active transition: scene j coming in, its window around its start
	let j = -1;
	for (let k = 1; k < film.scenes.length; k++) {
		const w = TT[kindOf(film.scenes[k])];
		const a = startOf(k) - w.lead;
		if (time >= a && time < a + w.dur) j = k;
	}
	const layer = (i: number, style?: React.CSSProperties, key?: string) => (
		<AbsoluteFill key={key ?? `s${i}`} style={style}>
			<SceneLayer film={film} sc={film.scenes[i]} time={time} t={time - startOf(i)} width={width} height={height} />
		</AbsoluteFill>
	);
	const layers: React.ReactNode[] = [];
	const overlays: React.ReactNode[] = [];
	let flash = 0;
	if (j < 0) layers.push(layer(idx));
	else {
		const kind = kindOf(film.scenes[j]);
		const w = TT[kind];
		const T = startOf(j);
		const p = clamp01((time - (T - w.lead)) / w.dur);
		const e = eio(p);
		const blur = Math.sin(Math.PI * e) * 18;
		const sign = rtl ? 1 : -1; // towards the reading side
		const objOrigin = horizontal ? `${((rtl ? 560 : width - 560) / width) * 100}% 45%` : '50% 51%';
		const showNew = time >= T;
		if (kind === 'tealWipe' || kind === 'mosaic') {
			layers.push(layer(showNew ? j : j - 1));
			if (kind === 'tealWipe') overlays.push(<TealWipe key="wipe" p={p} width={width} height={height} rtl={rtl} />);
			else overlays.push(<Mosaic key="mosaic" time={time} T={T} lead={w.lead} out={w.dur - w.lead} width={width} height={height} />);
		} else {
			if (showNew) layers.push(layer(j, kind === 'zoom' ? {opacity: clamp01((time - T) / 0.25), transform: `scale(${0.92 + 0.08 * easeOut((time - T) / 0.4)})`} : undefined));
			let st: React.CSSProperties = {};
			if (kind === 'whip' || kind === 'textWhip') st = {transform: `translateX(${sign * width * e}px)`, filter: `blur(${blur}px)`};
			if (kind === 'slide') st = {transform: `translate(${-sign * width * 0.7 * e}px, ${height * 0.45 * e}px)`, filter: `blur(${blur}px)`, opacity: 1 - e * e};
			if (kind === 'zoom') st = {transform: `scale(${1 + 3.2 * e * e})`, transformOrigin: objOrigin, opacity: 1 - Math.pow(e, 3), filter: `blur(${blur * 0.7}px)`};
			if (kind === 'fly') st = {transform: `scale(${1 + 1.2 * e}) translateY(${-height * 0.08 * e}px)`, transformOrigin: objOrigin, opacity: 1 - e, filter: `blur(${blur}px)`};
			if (kind === 'scatter') {
				// the old scene breaks into four pieces that fly apart
				const q = [
					['0 50% 50% 0', -1, -1],
					['0 0 50% 50%', 1, -1],
					['50% 50% 0 0', -1, 1],
					['50% 0 0 50%', 1, 1],
				] as const;
				q.forEach(([inset, dx, dy], k) =>
					layers.push(
						layer(j - 1, {clipPath: `inset(${inset})`, transform: `translate(${dx * width * 0.55 * e}px, ${dy * height * 0.35 * e}px) rotate(${dx * dy * 18 * e}deg)`, filter: `blur(${blur * 0.8}px)`, opacity: 1 - e}, `sc${k}`),
					),
				);
			} else if (p < 1) layers.push(layer(j - 1, st, 'old'));
			if (kind === 'fly') {
				// glass chips rush past the camera
				for (let k = 0; k < 7; k++) {
					const a = (k / 7) * Math.PI * 2 + 0.4;
					const r = (0.15 + 0.9 * e) * Math.max(width, height) * 0.6;
					const sz = (60 + 90 * e) * S * (1 + (k % 3) * 0.3);
					overlays.push(
						<div key={`chip${k}`} style={{position: 'absolute', left: width / 2 + Math.cos(a) * r - sz / 2, top: height * 0.45 + Math.sin(a) * r - sz * 0.35, width: sz, height: sz * 0.7, borderRadius: 14 * S, background: k % 2 ? 'rgba(67,203,197,0.85)' : 'rgba(255,255,255,0.14)', border: '2px solid rgba(255,255,255,0.35)', filter: `blur(${6 * e}px)`, opacity: Math.sin(Math.PI * p), transform: `rotate(${k * 23}deg)`}} />,
					);
				}
			}
		}
		if (kind === 'tealWipe') flash = 0;
	}
	// grid flash after a teal wipe (§8)
	film.scenes.forEach((sc, k) => {
		if (k > 0 && kindOf(sc) === 'tealWipe') {
			const T = startOf(k);
			flash = Math.max(flash, interpolate(time, [T + 0.05, T + 0.15, T + 0.6], [0, 1, 0], clamp));
		}
	});
	// end dive (§8): after the last word the camera pushes into a teal sphere until it fills the frame
	const lastEnd = film.words[film.words.length - 1].end;
	const dive = eio(clamp01((time - (lastEnd + 0.25)) / 1.0));
	const diveIn = Math.pow(clamp01((time - (lastEnd + 0.25)) / 1.1), 2);
	return (
		<AbsoluteFill style={{background: '#1D1F21'}}>
			<AbsoluteFill style={dive > 0 ? {transform: `scale(${1 + 4 * diveIn})`, filter: `blur(${12 * diveIn}px)`} : undefined}>
				<Ground width={width} height={height} t={time} seed={idx} flash={flash} />
				{layers}
			</AbsoluteFill>
			{dive > 0 && (
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
					<div
						style={{
							width: 2 * dive * Math.hypot(width, height) * 0.62,
							height: 2 * dive * Math.hypot(width, height) * 0.62,
							borderRadius: '50%',
							background: 'radial-gradient(circle at 38% 32%, #D9FFFB 0%, #65DDD5 30%, #43CBC5 70%, #1F8F8B 100%)',
							boxShadow: `0 0 ${120 * S}px ${40 * S}px rgba(67,203,197,${0.6 * dive})`,
						}}
					/>
				</AbsoluteFill>
			)}
			<div style={{position: 'absolute', left: 0, width, top: horizontal ? 940 : 1560 * S, opacity: 1 - dive}}>
				<CaptionLine words={film.words} chunks={chunks} time={time} dir={film.dir} S={S} />
			</div>
			{/* wipes cover everything, the caption line too */}
			{overlays}
			{film.voiceOver && <Audio src={film.voiceOver} />}
			{film.sound &&
				planTCues(film, film.sound).map((c, i) => {
					const from = Math.max(0, Math.round((c.hit - (c.sfx.peak - (c.sfx.skip ?? 0))) * fps));
					const len = Math.round((c.sfx.maxDur ?? 3) * fps);
					const fade = 4; // frames of fade-out when a long file is cut short
					return (
						<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
							<Audio
								src={c.sfx.src}
								trimBefore={Math.round((c.sfx.skip ?? 0) * fps)}
								volume={(f) => (c.sfx.maxDur ? c.gain * Math.min(1, (len - f) / fade) : c.gain) * Math.min(1, (durationInFrames - from - f) / 9)}
							/>
						</Sequence>
					);
				})}
		</AbsoluteFill>
	);
};
