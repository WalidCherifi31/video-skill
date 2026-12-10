// Film engine of Lowpoly Diorama (style.md §12). A film is a list of shots; each shot draws one
// moment of the shared 3D world through a keyframed camera, with captions and cards on top.
// Times are global seconds (film.ts / shots.tsx compute them from the word track).
// Transitions (style.md §8): cut · dissolve (time jump, light wash) · fly (push into the subject, blur,
// land on the next shot) · split (two panels slide in) · white (cut to white for the end card).
// A "move" is not a transition: the next shot's first camera key continues the last one.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {useFontsReady} from './fonts';
import {Captions, Card, groupWords, NotifyCard, Tone, Word} from './overlay';
import {Brand, EndCard, EndCardSpec} from './EndCard';
import {ENV, Env, V3} from './World';
import {Lights} from './sets';
import {LCueSpec, LSoundBook, planCues} from './sfx';

export type CamKey = {t: number; pos: V3; look: V3; fov?: number};
export type Panel3D = {env: Env; cam: CamKey[]; world: (t: number) => React.ReactNode};
export type TransitionKind = 'cut' | 'dissolve' | 'fly' | 'split' | 'white';
export type Shot = {
	id: string;
	start: number;
	env: Env;
	cam?: CamKey[];
	/** the world at time t (global seconds) */
	world?: (t: number) => React.ReactNode;
	/** split screen: panels stacked top → bottom (vertical) or right → left (horizontal) */
	panels?: Panel3D[];
	cards?: Card[];
	end?: {spec: EndCardSpec; glowAt: number};
	in?: {kind: TransitionKind; dur?: number};
};
export type LFilm = {
	id: string;
	durationSec: number;
	dir: 'rtl' | 'ltr';
	words: Word[];
	tones: Record<number, Tone>;
	breaks?: number[];
	shots: Shot[];
	brand: Brand;
	/** imported audio file (import vo from './vo.mp3') */
	vo?: string;
	/** SFX (style.md §11): roles → the video's sounds, and the story actions to be heard */
	sound?: LSoundBook;
	cues?: LCueSpec[];
	mode?: 'film' | 'spike' | 'fonts';
};

/** Default transition lengths (s). Fly is split: flyOut before the cut, flyIn after it. */
export const DUR = {dissolve: 0.4, split: 0.4, white: 0.15, flyOut: 0.3, flyIn: 0.4};
/** Idle drift after the last key: share of the distance to the look point per second (style.md §10). */
export const DRIFT = 0.012;

const ease = Easing.inOut(Easing.cubic);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Camera from keys: hold before the first, ease between, drift slowly in after the last. */
export const camAt = (keys: CamKey[], t: number): CamKey => {
	if (t <= keys[0].t) return keys[0];
	const last = keys[keys.length - 1];
	if (t >= last.t) {
		const d = Math.min(0.12, DRIFT * (t - last.t));
		return {...last, t, pos: last.pos.map((v, i) => v + (last.look[i] - v) * d) as V3};
	}
	let k = 0;
	while (keys[k + 1].t < t) k++;
	const a = keys[k];
	const b = keys[k + 1];
	const u = ease((t - a.t) / (b.t - a.t));
	const mix = (x: V3, y: V3) => x.map((v, i) => v + (y[i] - v) * u) as V3;
	return {t, pos: mix(a.pos, b.pos), look: mix(a.look, b.look), fov: (a.fov ?? 50) + ((b.fov ?? 50) - (a.fov ?? 50)) * u};
};

/** Horizontal frames keep the vertical frame's height coverage, pushed in a little (style.md §2). */
export const H_FOV = 0.85;

const Cam: React.FC<{k: CamKey; horiz: boolean; push: number}> = ({k, horiz, push}) => {
	const {camera} = useThree();
	const c = camera as THREE.PerspectiveCamera;
	c.position.set(...(k.pos.map((v, i) => v + (k.look[i] - v) * push) as V3));
	c.fov = (k.fov ?? 50) * (horiz ? H_FOV : 1);
	c.lookAt(...k.look);
	c.updateProjectionMatrix();
	return null;
};

const Scene3D: React.FC<{env: Env; cam: CamKey[]; world: (t: number) => React.ReactNode; t: number; w: number; h: number; horiz: boolean; push?: number}> = ({env, cam, world, t, w, h, horiz, push = 0}) => {
	const e = ENV[env];
	return (
		<div style={{position: 'absolute', inset: 0, background: `linear-gradient(${e.skyTop}, ${e.skyLow} 55%, ${e.skyLow})`}}>
			<ThreeCanvas width={w} height={h} shadows flat camera={{fov: 50, near: 0.05, far: 400, position: [0, 5, 20]}}>
				<Cam k={camAt(cam, t)} horiz={horiz} push={push} />
				<fog attach="fog" args={[e.fog, 28, 80]} />
				<Lights env={env} />
				{world(t)}
			</ThreeCanvas>
		</div>
	);
};

/** One shot's picture at time t (no captions / cards). */
const ShotView: React.FC<{film: LFilm; shot: Shot; t: number; w: number; h: number; horiz: boolean; push?: number; slide?: number}> = ({film, shot, t, w, h, horiz, push = 0, slide = 1}) => {
	if (shot.end) return <EndCard spec={shot.end.spec} brand={film.brand} t={t - shot.start} glowAt={shot.end.glowAt - shot.start} scale={Math.min(w, h) / 1080} horiz={horiz} />;
	if (shot.panels) {
		const n = shot.panels.length;
		return (
			<>
				{shot.panels.map((p, k) => {
					const off = (1 - slide) * 100 * (k < n / 2 ? -1 : 1);
					const pw = horiz ? w / n : w;
					const ph = horiz ? h : h / n;
					// vertical: top → bottom; horizontal: reading side (right) first
					const style: React.CSSProperties = horiz
						? {position: 'absolute', top: 0, width: pw, height: ph, right: k * pw, transform: `translateX(${-off}%)`}
						: {position: 'absolute', left: 0, width: pw, height: ph, top: k * ph, transform: `translateY(${off}%)`};
					return (
						<div key={k} style={{...style, overflow: 'hidden', boxShadow: '0 0 0 3px #0E1220'}}>
							<Scene3D env={p.env} cam={p.cam} world={p.world} t={t} w={pw} h={ph} horiz={horiz} />
						</div>
					);
				})}
			</>
		);
	}
	if (shot.world && shot.cam) return <Scene3D env={shot.env} cam={shot.cam} world={shot.world} t={t} w={w} h={h} horiz={horiz} push={push} />;
	return null;
};

export const shotIndexAt = (film: LFilm, t: number) => {
	let k = 0;
	film.shots.forEach((x, i) => {
		if (x.start <= t) k = i;
	});
	return k;
};
export const shotAt = (film: LFilm, t: number) => film.shots[shotIndexAt(film, t)];

export const LowpolyFilm: React.FC<{film: LFilm}> = ({film}) => {
	const ok = useFontsReady();
	const frame = useCurrentFrame();
	const {fps, width, height, durationInFrames} = useVideoConfig();
	const t = frame / fps;
	const horiz = width > height;
	const cues = React.useMemo(() => (film.sound ? planCues(film, film.sound) : []), [film]);
	/** type and UI scale with the short side; horizontal type is 0.8 × (style.md §2) */
	const scale = (Math.min(width, height) / 1080) * (horiz ? 0.8 : 1);
	const starts = React.useMemo(() => groupWords(film.words, film.breaks), [film]);
	if (!ok) return <AbsoluteFill style={{background: '#000'}} />;
	const k = shotIndexAt(film, t);
	const shot = film.shots[k];
	const prev = k > 0 ? film.shots[k - 1] : undefined;
	const next = film.shots[k + 1];
	const kind = shot.in?.kind ?? 'cut';
	const since = t - shot.start;
	const view = (s: Shot, extra: {push?: number; slide?: number} = {}) => <ShotView film={film} shot={s} t={t} w={width} h={height} horiz={horiz} {...extra} />;

	// incoming transition of the current shot
	let picture: React.ReactNode = view(shot);
	let overlay: React.ReactNode = null;
	let blur = 0;
	if (prev && kind === 'dissolve' && since < (shot.in?.dur ?? DUR.dissolve)) {
		const p = ease(since / (shot.in?.dur ?? DUR.dissolve));
		picture = (
			<>
				{view(prev)}
				<AbsoluteFill style={{opacity: p}}>{view(shot)}</AbsoluteFill>
			</>
		);
		overlay = <AbsoluteFill style={{background: '#FFF8EC', opacity: 0.35 * Math.sin(Math.PI * p)}} />;
	} else if (prev && kind === 'split' && since < (shot.in?.dur ?? DUR.split)) {
		const p = Easing.out(Easing.cubic)(since / (shot.in?.dur ?? DUR.split));
		picture = (
			<>
				{view(prev)}
				{view(shot, {slide: p})}
			</>
		);
	} else if (kind === 'fly' && since < DUR.flyIn) {
		const p = Easing.out(Easing.cubic)(since / DUR.flyIn);
		picture = view(shot, {push: -0.3 * (1 - p)});
		blur = 10 * (1 - p);
		overlay = <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.45 * (1 - p)}} />;
	}
	// outgoing transition into the next shot
	if (next) {
		const left = next.start - t;
		const nk = next.in?.kind ?? 'cut';
		if (nk === 'fly' && left < DUR.flyOut) {
			const q = Easing.in(Easing.cubic)(1 - left / DUR.flyOut);
			picture = view(shot, {push: 0.6 * q});
			blur = Math.max(blur, 10 * q);
			overlay = <AbsoluteFill style={{background: '#FFFFFF', opacity: 0.45 * q}} />;
		} else if (nk === 'white' && left < DUR.white) {
			overlay = <AbsoluteFill style={{background: '#FDFDFD', opacity: 1 - left / DUR.white}} />;
		}
	}
	const endShot = film.shots.find((s) => s.end);
	// horizontal: a card keeps its share of the height; in a split shot it keeps its PANEL — vertical panels
	// stack top → bottom, horizontal ones run right → left, so panel k's card moves to panel k's centre (style.md §2)
	const n = shot.panels?.length ?? 0;
	const place = (y: number) => {
		if (!n) return {y: ((y / 1920) * height) / scale, x: 0};
		const ph = 1920 / n;
		const k = Math.min(n - 1, Math.floor(y / ph));
		const cx = width - (k + 0.5) * (width / n);
		return {y: (((y - k * ph) / ph) * height) / scale, x: (cx - width / 2) / scale};
	};
	const fit = (c: Card): Card => (horiz ? {...c, ...place(c.y), to: c.to && {...c.to, ...place(c.to.y)}} : c);
	return (
		<AbsoluteFill style={{background: '#000'}}>
			<AbsoluteFill style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined}}>{picture}</AbsoluteFill>
			{overlay}
			{(shot.cards ?? []).map((c, i) => (
				<NotifyCard key={i} card={fit(c)} time={t} scale={scale} />
			))}
			<Captions words={film.words} time={t} tones={film.tones} starts={starts} scale={scale} top={horiz ? 110 : 200} maxWidth={horiz ? 1700 : 820} hideFrom={endShot ? endShot.start : Infinity} />
			{film.vo && <Audio src={film.vo} />}
			{cues.map((c, i) => {
				const from = Math.max(0, Math.round((c.hit - (c.sfx.peak - (c.sfx.skip ?? 0))) * fps));
				const len = Math.min(Math.round((c.sfx.maxDur ?? 3) * fps), durationInFrames - from);
				if (len <= 0) return null;
				return (
					<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
						<Audio
							src={c.sfx.src}
							trimBefore={Math.round((c.sfx.skip ?? 0) * fps)}
							volume={(f) => (c.sfx.maxDur ? c.gain * Math.min(1, (len - f) / 4) : c.gain) * Math.min(1, (durationInFrames - from - f) / 9)}
						/>
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};

export const fade = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], clamp);
