// The film engine (style.md §12). A film = words (timing/captions.json) + shots. Each shot draws its scene in
// world space (the 1080 × 1920 room) under a 2D camera, and its floating symbols (`fx`) in screen space.
// Cuts land in the pause before a shot's first word (§9); a place change dissolves (§8); captions are one word
// at a time on top (§5); grain + vignette over everything but the caption (§3).
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {type Cap, captionTrack, WordCaption, type Word} from './Caption';
import {useFontsReady} from './fonts';
import {C} from './palette';
import {type CueSpec, planCues, type SoundBook} from './sfx';
import {Defs, Finish} from './symbols';

export const FPS = 30;
const LEAD = 0.17; // s: the cut sits this far before the first word, inside the pause
const DISSOLVE = 14; // frames (≈ 0.45 s, reference 9.8–10.25 s), centred on the cut
const W = 1080, H = 1920;
const CAP_Y = 1470;
/** horizontal (§2): the vertical composition scaled by BOX into the middle of the 1920 × 1080 frame (top and bottom
 *  ≈ 4 % cropped); the room is drawn wider than 1080, so it carries on to both sides. */
export const BOX = 0.62;
const CAP_Y_LAND = 905;
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** camera: the world point at the centre of the frame, and the zoom (1 = the whole room) */
export type Cam = {x: number; y: number; z: number};
export const WIDE: Cam = {x: 540, y: 960, z: 1};

export type Ctx = {
	t: number; // seconds
	f: number; // frame
	at: (i: number) => number; // when word i is heard (s)
	t0: number; t1: number; // the shot's start / end (s)
	k: number; // 0 → 1 through the shot
	cam: Cam;
	/** world → screen */
	S: (x: number, y: number) => [number, number];
	/** 0 → 1 from second a over d seconds (an action starts on its word, §7) */
	ramp: (a: number, d: number, e?: (x: number) => number) => number;
	/** pop progress 0 → 1 over 6 frames from second a (symbols, §7) */
	pop: (a: number) => number;
};

export type Shot = {
	id: string;
	word: number; // first word (index in the word track)
	in?: 'cut' | 'dissolve'; // transition into this shot (default cut)
	cam?: [Cam, Cam]; // start → end (default WIDE, still)
	scene: (c: Ctx) => React.ReactNode;
	fx?: (c: Ctx) => React.ReactNode;
};

export type TFilm = {id: string; durationSec: number; mode?: 'spike' | 'film'; words?: Word[]; shots?: Shot[]; vo?: string; sound?: SoundBook; cues?: CueSpec[]};

const fit = (c: Cam): Cam => {
	const hx = W / 2 / c.z, hy = H / 2 / c.z;
	return {z: c.z, x: Math.min(W - hx, Math.max(hx, c.x)), y: Math.min(H - hy, Math.max(hy, c.y))};
};

/** cut frames: in the pause before each shot's first word, never before the last word has ended */
export const cutFrames = (words: Word[], shots: Shot[]) =>
	shots.map((s, i) => {
		if (!i) return 0;
		const w = words[s.word];
		const prevEnd = (words[s.word - 1] as Word & {end?: number}).end ?? words[s.word - 1].t;
		return Math.min(Math.round(w.t * FPS) - 1, Math.max(Math.round(prevEnd * FPS), Math.round((w.t - LEAD) * FPS)));
	});

const ctxOf = (shot: Shot, f: number, t0: number, t1: number, at: (i: number) => number): Ctx => {
	const t = f / FPS;
	const k = interpolate(t, [t0, t1], [0, 1], cl);
	const [a, b] = shot.cam ?? [WIDE, WIDE];
	const e = Easing.inOut(Easing.sin)(k);
	const cam = fit({x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, z: a.z * (b.z / a.z) ** e});
	const S = (x: number, y: number): [number, number] => [(x - cam.x) * cam.z + W / 2, (y - cam.y) * cam.z + H / 2];
	const c: Ctx = {
		t, f, at, t0, t1, k, cam, S,
		ramp: (s, d, ease = Easing.inOut(Easing.quad)) => interpolate(t, [s, s + d], [0, 1], {...cl, easing: ease}),
		pop: (s) => interpolate(f, [Math.round(s * FPS), Math.round(s * FPS) + 6], [0, 1], cl),
	};
	return c;
};

const ShotView: React.FC<{shot: Shot; f: number; t0: number; t1: number; at: (i: number) => number}> = ({shot, f, t0, t1, at}) => {
	const c = ctxOf(shot, f, t0, t1, at);
	const {cam} = c;
	return (
		<>
			<g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{shot.scene(c)}</g>
			{shot.fx?.(c)}
		</>
	);
};

export const ToonFilm: React.FC<{film: TFilm}> = ({film}) => {
	const f = useCurrentFrame();
	const {width, height} = useVideoConfig();
	const land = width > height;
	const fonts = useFontsReady();
	const words = film.words ?? [];
	const shots = film.shots ?? [];
	const cuts = React.useMemo(() => cutFrames(words, shots), [words, shots]);
	const caps: Cap[] = React.useMemo(() => captionTrack(words, new Map(shots.map((s, i) => [s.word, cuts[i] + (i ? 1 : 0)]))), [words, shots, cuts]);
	const end = Math.round(film.durationSec * FPS);
	const at = (i: number) => words[i].t;
	const sfx = React.useMemo(() => {
		if (!film.sound || !shots.length) return [];
		const sp = (i: number): [number, number] => [cuts[i] / FPS, (cuts[i + 1] ?? end) / FPS];
		const drawAt = (i: number, fr: number) => {
			const c = ctxOf(shots[i], fr, ...sp(i), (w) => words[w].t);
			return [shots[i].scene(c), shots[i].fx?.(c)];
		};
		return planCues(shots.length, shots.map((s) => s.in === 'dissolve'), cuts, end, drawAt, film.sound, film.cues);
	}, [film, shots, words, cuts, end]);
	if (!fonts || !shots.length) return null;
	let n = 0;
	while (n + 1 < cuts.length && f >= cuts[n + 1]) n++;
	const span = (i: number): [number, number] => [cuts[i] / FPS, (cuts[i + 1] ?? end) / FPS];
	// dissolve: the next shot fades in over the last half, or this one is still fading in over its first half
	const next = n + 1 < shots.length && shots[n + 1].in === 'dissolve' && f >= cuts[n + 1] - DISSOLVE / 2 ? n + 1 : -1;
	const prev = shots[n].in === 'dissolve' && n > 0 && f < cuts[n] + DISSOLVE / 2 ? n - 1 : -1;
	const layers: {i: number; o: number}[] = [];
	if (prev >= 0) layers.push({i: prev, o: 1}, {i: n, o: interpolate(f, [cuts[n] - DISSOLVE / 2, cuts[n] + DISSOLVE / 2], [0, 1], cl)});
	else if (next >= 0) layers.push({i: n, o: 1}, {i: next, o: interpolate(f, [cuts[next] - DISSOLVE / 2, cuts[next] + DISSOLVE / 2], [0, 1], cl)});
	else layers.push({i: n, o: 1});
	return (
		<AbsoluteFill style={{background: C.wall}}>
			{film.vo ? <Audio src={film.vo} /> : null}
			{sfx.map((c, i) => {
				const from = Math.max(0, Math.round((c.hit - (c.sfx.peak - (c.sfx.skip ?? 0))) * FPS));
				const len = Math.min(Math.round((c.sfx.maxDur ?? 3) * FPS), end - from);
				return len > 0 ? (
					<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
						<Audio src={c.sfx.src} trimBefore={Math.round((c.sfx.skip ?? 0) * FPS)} volume={(fr) => (c.sfx.maxDur ? c.gain * Math.min(1, (len - fr) / 4) : c.gain)} />
					</Sequence>
				) : null;
			})}
			<svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{position: 'absolute', inset: 0}}>
				<Defs />
				<g transform={land ? `translate(${width / 2 - (W / 2) * BOX} ${height / 2 - (H / 2) * BOX}) scale(${BOX})` : undefined}>
					{layers.map(({i, o}) => (
						<g key={shots[i].id} opacity={o}>
							<ShotView shot={shots[i]} f={f} t0={span(i)[0]} t1={span(i)[1]} at={at} />
						</g>
					))}
				</g>
				<Finish w={width} h={height} />
			</svg>
			<WordCaption caps={caps} frame={f} y={land ? CAP_Y_LAND : CAP_Y} size={land ? 68 : 74} />
		</AbsoluteFill>
	);
};
