// The film engine (style.md §5–§12): one persistent world, one slow camera move per shot, marks on top.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import type * as THREE from 'three';
import type {BaseFilm} from '../../../src/contract';
import {useFontsReady} from './fonts';
import {type Cam, Flash, projector, WordCaption} from './overlay';
import {type CueSpec, planCues, type SoundBook} from './sfx';
import {Daylight, PAL, type V3} from './World';

export type Word = {i: number; text: string; t: number; end: number};
/** A framing: the point the frame is centred on, the width of world it shows (metres, vertical film), camera lift. */
export type Framing = {x: number; y: number; w: number; lift?: number};
/** Marks get the frame, the world → screen projection and `at(word, dx?)`: the frame a word is heard. */
export type Ctx = {t: number; frame: number; px: (p: V3) => [number, number]; at: (word: number, dt?: number) => number; w: number; h: number; k: number; land: boolean};
export type Shot = {
	id: string;
	/** index of the first word; the cut sits `LEAD` before it, in the pause */
	word: number;
	cut?: 'flash' | 'plain';
	cam: [Framing, Framing];
	/** horizontal framing: `w` is then the width of the 16:9 frame. Without it the shot is boxed: the vertical composition scaled into the middle (BOX). */
	wide?: [Framing, Framing];
	marks?: (c: Ctx) => React.ReactNode;
};
/** Foreground placement: the world point seen at pixel (x, y) where one metre covers `s` px.
 *  Put a person there and they stand close to the lens, waist up, while the street stays behind (§10). */
export type Front = (x: number, y: number, s: number) => V3;
export type SFilm = BaseFilm & {
	mode?: 'film' | 'spike' | 'fonts';
	words?: Word[];
	shots?: Shot[];
	/** the whole world at time t (seconds); `at(word)` = its onset in seconds, `shot` = id on screen */
	world?: (t: number, at: (word: number) => number, shot: string, front: Front, land: boolean) => React.ReactNode;
	vo?: string;
	/** role → this video's sounds (§11); without it the film is silent apart from the voice */
	sound?: SoundBook;
	/** story actions to be heard, each on its action word (§11) */
	cues?: CueSpec[];
};

export const FPS = 30;
const LEAD = 5; // frames between a cut and the voice (§9)
const FOV = 30;
const TAN = Math.tan((FOV * Math.PI) / 360);
const PAIR = 0.16; // a word shorter than this shares the screen with the next one (§5)

/** Cut frames: LEAD before the first word, but never before the last word has ended. */
export const cutFrames = (shots: Shot[], words: Word[]) =>
	shots.map((s, i) => (i === 0 ? 0 : Math.round(Math.max(words[s.word].t - LEAD / FPS, words[s.word - 1].end + 1 / FPS) * FPS)));

const bare = (s: string) => s.replace(/[،.؟…:!,?]/g, '').trim();
/** One word at a time; very short words pair up; the first word of a beat shows one frame after its cut. */
export const captionTrack = (words: Word[], shots: Shot[], cuts: number[]) => {
	const first = new Map(shots.map((s, i) => [s.word, cuts[i] + (i ? 1 : 0)]));
	const out: {text: string; at: number}[] = [];
	for (let i = 0; i < words.length; i++) {
		const at = first.get(i) ?? Math.round(words[i].t * FPS);
		const pair = i + 1 < words.length && words[i + 1].t - words[i].t < PAIR && !first.has(i + 1);
		out.push({text: pair ? `${bare(words[i].text)} ${bare(words[i + 1].text)}` : bare(words[i].text), at});
		if (pair) i++;
	}
	return out;
};

const toCam = (f: Framing, aspect: number): Cam => {
	const h = f.w / aspect;
	const dist = h / 2 / TAN;
	return {pos: [f.x, f.y + (f.lift ?? 0.05) * h, dist], look: [f.x, f.y, 0], fov: FOV};
};
/** Horizontal film, shot with no `wide` framing (§2): the approved vertical composition, scaled by BOX into the
 *  middle of the frame (its top and bottom 4 % cropped); the world carries on to both sides. People placed with
 *  `front`, marks and `px` keep working in vertical pixels. */
const BOX = 0.62;
const VW = 1080, VH = 1920;
const boxed = (f: Framing, W: number): Framing => ({...f, w: (f.w * W) / (VW * BOX)});
const lerp = (a: Framing, b: Framing, t: number): Framing => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w * (b.w / a.w) ** t, lift: (a.lift ?? 0.05) + ((b.lift ?? 0.05) - (a.lift ?? 0.05)) * t});

const SetCam: React.FC<{cam: Cam}> = ({cam}) => {
	const {camera} = useThree();
	const c = camera as THREE.PerspectiveCamera;
	c.position.set(...cam.pos); c.fov = cam.fov; c.lookAt(...cam.look); c.updateProjectionMatrix();
	return null;
};

export const StoryFilm: React.FC<{film: SFilm}> = ({film}) => {
	const frame = useCurrentFrame();
	const {width, height, durationInFrames} = useVideoConfig();
	const fonts = useFontsReady();
	const {words = [], shots = [], world} = film;
	const cuts = React.useMemo(() => cutFrames(shots, words), [shots, words]);
	const captions = React.useMemo(() => captionTrack(words, shots, cuts), [shots, words, cuts]);
	const sfx = React.useMemo(() => (film.sound ? planCues(shots, words, cuts, durationInFrames, film.sound, film.cues, {w: width, h: height}) : []), [film, shots, words, cuts, durationInFrames, width, height]);
	if (!fonts) return null;
	let n = 0;
	while (n + 1 < cuts.length && frame >= cuts[n + 1]) n++;
	const end = cuts[n + 1] ?? Math.round(film.durationSec * FPS);
	const k = interpolate(frame, [cuts[n], end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
	const shot = shots[n], box = width > height && !shot.wide, land = width > height && !box;
	const [from, to] = box ? [boxed(shot.cam[0], width), boxed(shot.cam[1], width)] : land ? shot.wide! : shot.cam;
	const cam = toCam(lerp(from, to, k), width / height);
	// a boxed shot works in vertical pixels: (x, y) ↔ the frame's centre + (x − 540, y − 960) · BOX
	const ox = width / 2 - (VW / 2) * BOX, oy = height / 2 - (VH / 2) * BOX;
	const toScreen = (x: number, y: number): [number, number] => (box ? [ox + x * BOX, oy + y * BOX] : [x, y]);
	const project = projector(cam, width, height);
	const px = (p: V3): [number, number] => {
		const [x, y] = project(p);
		return box ? [(x - ox) / BOX, (y - oy) / BOX] : [x, y];
	};
	const ctx: Ctx = {t: frame / FPS, frame, px, at: (w, dt = 0) => Math.round((words[w].t + dt) * FPS), w: box ? VW : width, h: box ? VH : height, k, land};
	const front: Front = (vx, vy, vs) => {
		const [x, y] = toScreen(vx, vy), s = box ? vs * BOX : vs;
		const d = height / 2 / (s * TAN), P = cam.pos, L = cam.look;
		const n = Math.hypot(L[1] - P[1], L[2] - P[2]), fy = (L[1] - P[1]) / n, fz = (L[2] - P[2]) / n;
		const u = (height / 2 - y) / s; // camera up = (0, −fz, fy)
		return [P[0] + (x - width / 2) / s, P[1] + fy * d - fz * u, P[2] + fz * d + fy * u];
	};
	return (
		<AbsoluteFill style={{background: `linear-gradient(${PAL.skyTop}, ${PAL.skyLow} 50%)`}}>
			<ThreeCanvas width={width} height={height} shadows flat camera={{fov: FOV, position: [0, 0, 20], near: 0.1, far: 200}}>
				<SetCam cam={cam} />
				<Daylight />
				{world?.(frame / FPS, (w) => words[w].t, shots[n].id, front, land)}
			</ThreeCanvas>
			{box ? (
				<div style={{position: 'absolute', left: ox, top: oy, width: VW, height: VH, transform: `scale(${BOX})`, transformOrigin: '0 0'}}>{shot.marks?.(ctx)}</div>
			) : (
				shot.marks?.(ctx)
			)}
			<WordCaption words={captions} frame={frame} {...(width > height ? {y: 905, size: 68} : {})} />
			<Flash frame={frame} cuts={cuts.filter((_, i) => i > 0 && shots[i].cut !== 'plain')} />
			{film.vo ? <Audio src={film.vo} /> : null}
			{sfx.map((c, i) => {
				const from = Math.max(0, Math.round((c.hit - (c.sfx.peak - (c.sfx.skip ?? 0))) * FPS));
				const len = Math.min(Math.round((c.sfx.maxDur ?? 3) * FPS), durationInFrames - from);
				return len > 0 ? (
					<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
						<Audio src={c.sfx.src} trimBefore={Math.round((c.sfx.skip ?? 0) * FPS)} volume={(f) => (c.sfx.maxDur ? c.gain * Math.min(1, (len - f) / 4) : c.gain)} />
					</Sequence>
				) : null;
			})}
		</AbsoluteFill>
	);
};
