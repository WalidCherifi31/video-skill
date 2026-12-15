// The film engine (style.md §5–§12). A film = words (timing) + headlines (storyboard notation) + scenes + chapters.
// The ground and the glow arch never change; a scene draws its stage (`back` SVG, `three` 3D, `front` SVG) and the
// scenes crossfade over XF frames centred on a cut in the pause before the scene's first word (§8). Headlines run on
// their own clock on top (§5), the chapter chip above them.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, Audio, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import type {BaseFilm} from '../../../src/contract';
import {StudioLight} from './Chair3D';
import {useFontsReady} from './fonts';
import {type Box, Chip, type Head, HeadlineTrack, parseHeads, stackBottom, type Word} from './Headline';
import {C} from './palette';
import {type CueSpec, planCues, type SoundBook} from './sfx';
import {Defs, Ground} from './stage';

export const FPS = 30;
const LEAD = 0.17; // s: the cut sits this far before the first word
export const XF = 6; // crossfade frames (§8, measured 5–6)
/** horizontal layout (§2): stage band from vertical y HS0, scaled by HSCALE, left edge at HX; text column HBOX */
export const HS0 = 540, HSCALE = 0.84, HX = 70;
export const HBOX: Box = {left: 970, width: 920, top: 330, maxw: 840};
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Ctx = {
	f: number; // frame
	t: number; // s
	w: (i: number) => number; // frame word i is heard
	ramp: (from: number, d: number) => number; // 0 → 1 over d frames from frame `from`
	k: number; // 0 → 1 through the scene
	f0: number; f1: number; // scene start / end (frames)
};
export type Scene = {
	id: string;
	word: number; // first word
	/** stage top (px): the headline stack must end above it (§13) */
	top?: number;
	/** glow arch opacity behind this scene (default 1; the end card has none) */
	glow?: number;
	back?: (c: Ctx) => React.ReactNode;
	three?: (c: Ctx) => React.ReactNode;
	front?: (c: Ctx) => React.ReactNode;
};
export type Chapter = {n: number; label: string; word: number; until: number};
/** sound (§11): `sound` = role → sound (the video's kit); `cues` = story actions; `mix` 'sfx' / 'vo' = one stem only */
export type MFilm = BaseFilm & {mode?: 'film'; words: Word[]; heads: string[]; scenes: Scene[]; chapters?: Chapter[]; vo?: string; sound?: SoundBook; cues?: CueSpec[]; mix?: 'sfx' | 'vo'};

export const cutFrames = (words: Word[], scenes: Scene[]) =>
	scenes.map((s, i) => {
		if (!i) return 0;
		const w = words[s.word];
		const prevEnd = words[s.word - 1].end ?? words[s.word - 1].t;
		return Math.min(Math.round(w.t * FPS) - 1, Math.max(Math.round(prevEnd * FPS), Math.round((w.t - LEAD) * FPS)));
	});

/** headline stacks that would run into their scene's stage (§13); returns messages */
export const overlapCheck = (heads: Head[], words: Word[], scenes: Scene[]) => {
	const out: string[] = [];
	const cuts = cutFrames(words, scenes);
	for (const h of heads) {
		const a = Math.round(words[h.first].t * FPS), b = Math.round(words[h.last].t * FPS);
		scenes.forEach((s, i) => {
			const s0 = cuts[i], s1 = cuts[i + 1] ?? Infinity;
			if (s.top !== undefined && a < s1 && b >= s0 && stackBottom(h) > s.top) out.push(`scene ${s.id}: headline «${h.lines.map((l) => l.words.map((w) => w.text).join(' ')).join(' / ')}» ends at ${stackBottom(h)} > stage top ${s.top}`);
		});
	}
	return out;
};

const SceneLayer: React.FC<{s: Scene; c: Ctx; o: number}> = ({s, c, o}) => (
	<AbsoluteFill style={{opacity: o}}>
		{s.back ? (
			<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{s.back(c)}
			</svg>
		) : null}
		{s.three ? (
			<ThreeCanvas width={1080} height={1920} shadows flat gl={{alpha: true, antialias: true}} camera={{fov: 30, position: [0, 0, 20], near: 0.1, far: 100}} style={{position: 'absolute', inset: 0}}>
				<StudioLight />
				{s.three(c)}
			</ThreeCanvas>
		) : null}
		{s.front ? (
			<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
				{s.front(c)}
			</svg>
		) : null}
	</AbsoluteFill>
);

export const MintFilm: React.FC<{film: MFilm}> = ({film}) => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const fonts = useFontsReady();
	const {words, scenes} = film;
	const heads = React.useMemo(() => parseHeads(film.heads, words), [film.heads, words]);
	const cuts = React.useMemo(() => cutFrames(words, scenes), [words, scenes]);
	const end = Math.round(film.durationSec * FPS);
	const sfx = React.useMemo(() => {
		if (!film.sound || film.mix === 'vo') return [];
		const spans = cuts.map((c0, i): [number, number] => [c0, cuts[i + 1] ?? end]);
		const ctxAt = (i: number, fr: number): Ctx => ({
			f: fr, t: fr / FPS, f0: spans[i][0], f1: spans[i][1], k: interpolate(fr, spans[i], [0, 1], cl),
			w: (j) => Math.round(words[j].t * FPS),
			ramp: (from, d) => interpolate(fr, [from, from + d], [0, 1], cl),
		});
		const draw = (i: number, fr: number) => {
			const c = ctxAt(i, fr);
			return [scenes[i].back?.(c), scenes[i].front?.(c)];
		};
		const story = (film.cues ?? []).map((q) => ({role: q.role, at: Math.round((words[q.word].t + (q.dt ?? 0)) * FPS), gain: q.gain}));
		return planCues(spans, draw, film.sound, story);
	}, [film.sound, film.cues, film.mix, cuts, end, words, scenes]);
	const audio = (
		<>
			{film.vo && film.mix !== 'sfx' ? <Audio src={film.vo} /> : null}
			{sfx.map((c, i) => {
				const from = Math.max(0, Math.round((c.hit - (c.sfx.peak - (c.sfx.skip ?? 0))) * FPS));
				const len = Math.min(Math.round((c.sfx.maxDur ?? 3) * FPS), end - from);
				return len > 0 ? (
					<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
						<Audio src={c.sfx.src} trimBefore={Math.round((c.sfx.skip ?? 0) * FPS)} volume={(fr) => (c.sfx.maxDur ? c.gain * Math.min(1, (len - fr) / 4) : c.gain)} />
					</Sequence>
				) : null;
			})}
		</>
	);
	if (!fonts) return null;
	const bad = overlapCheck(heads, words, scenes);
	if (bad.length) throw new Error(bad.join('\n'));
	let n = 0;
	while (n + 1 < cuts.length && f >= cuts[n + 1] - XF / 2) n++;
	const span = (i: number): [number, number] => [cuts[i], cuts[i + 1] ?? end];
	const ctx = (i: number): Ctx => {
		const [f0, f1] = span(i);
		return {
			f, t: f / FPS, f0, f1, k: interpolate(f, [f0, f1], [0, 1], cl),
			w: (j) => Math.round(words[j].t * FPS),
			ramp: (from, d) => interpolate(f, [from, from + d], [0, 1], cl),
		};
	};
	const layers: {i: number; o: number}[] = [];
	if (n > 0 && f < cuts[n] + XF / 2) layers.push({i: n - 1, o: 1}, {i: n, o: interpolate(f, [cuts[n] - XF / 2, cuts[n] + XF / 2], [0, 1], cl)});
	else layers.push({i: n, o: 1});
	const onW = (j: number) => Math.round(words[j].t * FPS);
	// chips (§5): from the chapter's second headline to the cut before its `until` word
	const chips = (film.chapters ?? []).map((ch) => {
		const second = heads.find((h) => h.first > ch.word);
		const from = second ? onW(second.first) : onW(ch.word);
		const to = ch.until < words.length ? Math.round((words[ch.until].t - LEAD) * FPS) : end;
		return {...ch, from, to};
	});
	const land = width > height;
	// glow arch: blends between the two scenes of a crossfade
	const g = (i: number) => scenes[i].glow ?? 1;
	const glowNow = layers.length === 2 ? g(layers[0].i) * (1 - layers[1].o) + g(layers[1].i) * layers[1].o : g(layers[0].i);
	const stage = (
		<>
			<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				<Defs />
				<Ground glow={glowNow} bare={land} />
			</svg>
			{layers.map(({i, o}) => (
				<SceneLayer key={scenes[i].id} s={scenes[i]} c={ctx(i)} o={o} />
			))}
		</>
	);
	const chipEls = (box?: Box) => chips.map((ch) => <Chip key={ch.n} n={ch.n} label={ch.label} frame={f} from={ch.from} to={ch.to} box={box} />);
	if (!land)
		return (
			<AbsoluteFill style={{background: C.ground}}>
				{audio}
				{stage}
				{chipEls()}
				<HeadlineTrack heads={heads} words={words} frame={f} />
			</AbsoluteFill>
		);
	// horizontal (§2): the stage band of the vertical frame (y HS0 → HS0 + 1080 / HSCALE) on the left, the
	// headline column on the right (the reading start for Arabic)
	return (
		<AbsoluteFill style={{background: `linear-gradient(${C.ground} 0%, ${C.ground} 60%, ${C.groundLow} 100%)`}}>
			{audio}
			<div style={{position: 'absolute', left: HX, top: 0, width: 1080, height: 1920, transform: `translateY(${-HS0 * HSCALE}px) scale(${HSCALE})`, transformOrigin: '0 0'}}>{stage}</div>
			{chipEls(HBOX)}
			<HeadlineTrack heads={heads} words={words} frame={f} box={HBOX} />
		</AbsoluteFill>
	);
};
