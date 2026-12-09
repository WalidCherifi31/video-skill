// A Kinetic Editorial film: scenes on the VO timeline (style.md §2, §5–§8).
// Scene layout (vertical): head lines at the top, the hero object (or a big mid line) in the
// centre, foot lines under it. The hook scene is a title box with the lime sphere on its corner.
// Scene changes (§8): zoom-through, hard cut (also switches the ground), push, swipe. In the
// moving kinds only the OLD scene moves out; the new one builds on the ground by its own
// entrances (words on their onsets, the object pops).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Ground} from './Ground';
import {Line, Phrase, TitleBox, Word} from './Kinetic';
import {BrandMark, OBJECTS, Sphere, Star4, popScale} from './objects';
import {GroundName} from './tokens';
import {useKineticFonts} from './fonts';
import {KSoundBook, planKCues} from './sfx';

export type KTransition = 'cut' | 'zoom' | 'push' | 'swipe';
export type KScene = {
	id: string;
	/** caption index of the scene's first spoken word */
	first: number;
	ground: GroundName;
	/** how this scene comes in (default: push / swipe alternating; a ground change is always a cut) */
	transition?: KTransition;
	title?: Line[];
	head?: Line[];
	/** name from OBJECTS; `icon` + src for an Icons8 icon (style.md §6) */
	object?: {name: string; at?: Record<string, number>; dotted?: boolean; src?: string};
	mid?: Line[];
	foot?: Line[];
	stars?: boolean;
	align?: 'start' | 'center';
};
export type KFilm = {
	id: string;
	durationSec: number;
	dir: 'rtl' | 'ltr';
	voiceOver?: string;
	words: Word[];
	scenes: KScene[];
	brand?: {Mark: BrandMark};
	/** this video's sounds by role (style.md §11; roles in sfx.ts) */
	sound?: KSoundBook;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const eio = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** Transition windows (s): the old scene starts moving `lead` before the change and is gone after `dur`. */
export const KT = {zoom: {lead: 0.08, dur: 0.34}, push: {lead: 0.22, dur: 0.3}, swipe: {lead: 0.22, dur: 0.32}, cut: {lead: 0, dur: 0}};

export const planKTransitions = (film: KFilm): KTransition[] => {
	let alt = 0;
	return film.scenes.map((s, i) => {
		if (i === 0) return 'cut';
		if (s.ground !== film.scenes[i - 1].ground) return 'cut';
		if (s.transition) return s.transition;
		return alt++ % 2 ? 'swipe' : 'push';
	});
};

const SceneLayer: React.FC<{film: KFilm; sc: KScene; time: number; t: number; width: number; height: number}> = ({film, sc, time, t, width, height}) => {
	// reading side: where a line starts (right in RTL, left in LTR); the far side is the other one
	const side = film.dir === 'rtl' ? 'right' : 'left';
	const far = film.dir === 'rtl' ? 'left' : 'right';
	const mirror = film.dir === 'rtl' ? -1 : 1; // flips rotations so decorations mirror with the layout
	const horizontal = width > height;
	// Layout per format (style.md §2). Horizontal: text column on the reading side, object stage on the other.
	const S = horizontal ? 0.8 : width / 1080;
	const stageX = film.dir === 'rtl' ? 540 : width - 540;
	const L = horizontal
		? {pad: 120, colW: 760, title: 300, head: 250, obj: {cx: stageX, top: 255, size: 570}, mid: {cx: stageX, top: 390, w: 960}, foot: 700}
		: {pad: 80, colW: width - 160, title: 620, head: 250, obj: {cx: width / 2, top: 760, size: 620}, mid: {cx: width / 2, top: 820, w: width}, foot: sc.mid ? 1320 : 1460};
	const Obj = sc.object ? OBJECTS[sc.object.name] : undefined;
	const objIn = popScale(interpolate(t, [0.05, 0.45], [0, 1], clamp));
	// idle drift (§7): objects float a little so no frame is fully still
	const driftY = Math.sin(t * 1.7) * 8 * S;
	const driftR = Math.sin(t * 1.1 + 1) * 1.2;
	const uid = `s${sc.id}`;
	const startT = time - t;
	// The column sits on the reading side; inside it the block starts at the reading start
	// (`direction` makes flex-start = right in RTL, left in LTR).
	const block = (lines: Line[], top: number) => (
		<div style={{position: 'absolute', top, [side]: L.pad, width: L.colW, direction: film.dir, display: 'flex', justifyContent: sc.align === 'center' ? 'center' : 'flex-start'}}>
			<Phrase lines={lines} words={film.words} time={time} dir={film.dir} align={sc.align} scale={S} maxWidth={L.colW} />
		</div>
	);
	return (
		<AbsoluteFill>
			{sc.stars && (
				<>
					{/* light star at the top of the reading start, dark star at the bottom of the far side; spin mirrors too */}
					<div style={{position: 'absolute', [side]: -40 * S, top: 120 * S, transform: `scale(${popScale(interpolate(t, [0.1, 0.5], [0, 1], clamp))})`}}>
						<Star4 uid={`${uid}a`} size={260 * S} rot={mirror * (-8 + t * 6)} />
					</div>
					<div style={{position: 'absolute', [far]: -70 * S, bottom: 260 * S, transform: `scale(${popScale(interpolate(t, [0.25, 0.65], [0, 1], clamp))})`}}>
						<Star4 uid={`${uid}b`} size={300 * S} dark rot={mirror * (12 - t * 5)} />
					</div>
				</>
			)}
			{sc.title && (
				<div style={{position: 'absolute', top: L.title, left: 0, width, display: 'flex', justifyContent: 'center'}}>
					<div style={{position: 'relative'}}>
						<TitleBox lines={sc.title} words={film.words} time={time} dir={film.dir} t0={startT} scale={S} />
						<div style={{position: 'absolute', [far]: -70 * S, top: -140 * S, transform: `translateY(${driftY}px) scale(${popScale(interpolate(t, [0.35, 0.75], [0, 1], clamp))})`}}>
							<Sphere uid={`${uid}sp`} t={t} at={{}} r={78 * S} />
						</div>
					</div>
				</div>
			)}
			{sc.head && block(sc.head, L.head)}
			{Obj && (
				<div style={{position: 'absolute', left: L.obj.cx - L.obj.size / 2, top: L.obj.top, width: L.obj.size, height: L.obj.size, transform: `translateY(${driftY}px) rotate(${driftR}deg) scale(${objIn})`}}>
					{sc.object?.dotted && (
						<svg width="100%" height="100%" viewBox="0 0 620 620" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
							<circle cx={310} cy={310} r={330} fill="none" stroke="#141414" strokeWidth={3} strokeDasharray="2 12" strokeLinecap="round"
								strokeDashoffset={-t * 18} opacity={interpolate(t, [0.2, 0.6], [0, 0.9], clamp)} />
						</svg>
					)}
					<Obj t={t} at={sc.object?.at ?? {}} uid={uid} brand={film.brand} src={sc.object?.src} />
				</div>
			)}
			{sc.mid && (
				<div style={{position: 'absolute', top: L.mid.top, left: L.mid.cx - L.mid.w / 2, width: L.mid.w, display: 'flex', justifyContent: 'center'}}>
					<Phrase lines={sc.mid} words={film.words} time={time} dir={film.dir} align="center" scale={S} maxWidth={L.mid.w - 2 * L.pad} />
				</div>
			)}
			{sc.foot && block(sc.foot, L.foot)}
		</AbsoluteFill>
	);
};

export const KineticFilm: React.FC<{film: KFilm}> = ({film}) => {
	const frame = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();
	useKineticFonts();
	const time = frame / fps;
	const kinds = planKTransitions(film);
	const startOf = (i: number) => (film.scenes[i].first === 0 ? 0 : film.words[film.scenes[i].first].t);
	let idx = 0;
	film.scenes.forEach((_, i) => {
		if (time >= startOf(i)) idx = i;
	});
	// the next change may already be pulling the current scene out (lead), or the last one still moving out
	const next = idx + 1 < film.scenes.length ? idx + 1 : -1;
	const leadNext = next > 0 && time >= startOf(next) - KT[kinds[next]].lead;
	const outIdx = leadNext ? idx : idx > 0 && time < startOf(idx) + KT[kinds[idx]].dur - KT[kinds[idx]].lead ? idx - 1 : -1;
	const outKind = leadNext ? kinds[next] : outIdx >= 0 ? kinds[idx] : 'cut';
	const changeT = leadNext ? startOf(next) : startOf(idx);
	const inIdx = leadNext ? -1 : idx; // during the lead the new scene has not started yet
	const showIdx = leadNext ? idx : idx;
	// push: the old scene leaves towards the side its lines start from (right in RTL, left in LTR),
	// as a page turns forward in that script
	const sign = film.dir === 'rtl' ? 1 : -1;
	let outStyle: React.CSSProperties = {};
	if (outIdx >= 0 && outKind !== 'cut') {
		const w = KT[outKind];
		const e = eio(clamp01((time - (changeT - w.lead)) / w.dur));
		const blur = Math.sin(Math.PI * e) * 14;
		if (outKind === 'zoom') outStyle = {transform: `scale(${1 + 2.6 * e * e})`, transformOrigin: `50% ${height > width ? 38 : 40}%`, opacity: 1 - Math.pow(e, 3), filter: `blur(${blur * 0.6}px)`};
		if (outKind === 'push') outStyle = {transform: `translateX(${sign * width * e}px)`, filter: `blur(${blur}px)`};
		if (outKind === 'swipe') outStyle = {transform: `translateY(${-height * e}px)`, filter: `blur(${blur}px)`};
	}
	const groundIdx = inIdx >= 0 ? inIdx : showIdx;
	return (
		<AbsoluteFill>
			<Ground width={width} height={height} kind={film.scenes[groundIdx].ground} t={time} seed={0} />
			{inIdx >= 0 && (outIdx < 0 || outKind !== 'cut') && (
				<SceneLayer film={film} sc={film.scenes[inIdx]} time={time} t={time - startOf(inIdx)} width={width} height={height} />
			)}
			{outIdx >= 0 && outKind !== 'cut' && (
				<AbsoluteFill style={outStyle}>
					<SceneLayer film={film} sc={film.scenes[outIdx]} time={time} t={time - startOf(outIdx)} width={width} height={height} />
				</AbsoluteFill>
			)}
			{film.voiceOver && <Audio src={film.voiceOver} />}
			{/* SFX (style.md §11): placed by hit time; the file starts at hit − its peak offset */}
			{film.sound &&
				planKCues(film, kinds, film.sound).map((c, i) => {
					const from = Math.max(0, Math.round((c.hit - c.sfx.peak) * fps));
					const len = Math.round((c.sfx.maxDur ?? 3) * fps);
					const fade = 4; // frames of fade-out when a long file is cut short
					return (
						<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
							<Audio src={c.sfx.src} volume={(f) => (c.sfx.maxDur ? c.gain * Math.min(1, (len - f) / fade) : c.gain)} />
						</Sequence>
					);
				})}
		</AbsoluteFill>
	);
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
