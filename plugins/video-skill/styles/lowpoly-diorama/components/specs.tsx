// Scene specs → shots (style.md §15; DECISIONS.md: the storyboard's scene specs are the contract).
// `tools/specs.mjs` reads the JSON block under "## Scene specs" in <video>/storyboard.md, turns every word
// reference ("w38", "w38+0.45", "w38.end") into seconds and writes <video>/scenes.gen.json. `fromSpecs` turns that
// data into the engine's shots (world functions included), so a film is never typed by hand.
//
// Values that may move (style.md §15 "values"):
//   number | {ramp: [a, b], from?: 0, to?: 1, ease?: 'inout' | 'linear' | 'out'} | {pulse: [a, b], amp?: 1, base?: 0}
//   | {wave: hz, amp: n, base?: 0} | {step: a, from: v, to: v}
// Vectors: [x, y, z] | {a: '<anchor>', d?: [dx, dy, dz]} | {step: a, from: vec, to: vec}
import React from 'react';
import {Easing, interpolate} from 'remotion';
import type {CamKey, Panel3D, Shot, TransitionKind} from './LowpolyFilm';
import type {Card, Tone, Word} from './overlay';
import type {LCueSpec} from './sfx';
import type {EndCardSpec} from './EndCard';
import {ARMS, Figure, Look, PAL, Phone, V3} from './World';
import type {Arm, Env} from './World';
import {DENTIST, FRONT_Z, HandPhone, HOME_X, HomeSet, OTHER_X, OUR, OUR_X, Ring, SARA, StreetSet, ChatState} from './sets';
import {Badge, Bubble3D, DeskCalendar, DoorTag, GiftBox, PriceSign, Shards, siteDraw} from './props';

// ---------- anchors (style.md §12) ----------
export const DESK_TOP = 1.27;
export const SIGN_Y = 3.85;
/** World anchors (metres). Home-set props are local to the room (its origin = `home`). */
export const ANCHORS: Record<string, V3> = {
	our: [OUR_X, 0, 0],
	other: [OTHER_X, 0, 0],
	door: [OUR_X, 0.16, FRONT_Z],
	otherDoor: [OTHER_X, 0.16, FRONT_Z],
	sign: [OUR_X, SIGN_Y, FRONT_Z],
	phone: OUR.phone,
	desk: [OUR.desk[0], DESK_TOP, OUR.desk[2]],
	chair: OUR.chair,
	home: [HOME_X, 0, 0],
};

/** Cast looks by name (sets.tsx + the pilot's extras). */
export const LOOKS: Record<string, Look> = {
	SARA,
	DENTIST,
	PATIENT: {top: '#4C6FA8', pants: '#2B2B33', hair: '#3A2A20', hairStyle: 'short', beard: true},
	RECEPTION: {top: '#8E5A7A', pants: '#2F3A4C', hair: '#2A201C', hairStyle: 'bun'},
};

/**
 * Camera presets (style.md §10): tested framings, each clear of the caption band (top 20 %) in vertical and
 * horizontal. A spec key names one and may shift it: {t, preset, d?: pos offset, dl?: look offset, fov?}.
 */
const H = HOME_X;
export const PRESETS: Record<string, {pos: V3; look: V3; fov: number; note: string}> = {
	'street.wide': {pos: [1.2, 8.5, 21], look: [1.6, 1.4, -3], fov: 50, note: 'both clinics, city behind; opening / chapter turns'},
	'street.morning': {pos: [0.6, 7.2, 19], look: [0.4, 1.4, -3], fov: 50, note: 'the street wide for walks between the clinics'},
	'clinic.front': {pos: [4.3, 2.45, 4.8], look: [4.2, 1.45, -3.6], fov: 42, note: 'our clinic through the glass, desk + door; sign above the frame'},
	'clinic.door': {pos: [OUR_X, 2.0, 4.4], look: [OUR_X, 1.2, -2], fov: 46, note: 'outside our door, for walking in'},
	'desk.close': {pos: [4.6, 2.6, -0.7], look: [4.4, 1.5, -3.6], fov: 44, note: 'the desk phone close (≥ 2.9 m, bubbles ≤ 0.9 wide fit)'},
	'desk.props': {pos: [4.85, 2.5, -0.9], look: [4.85, 1.25, -3.45], fov: 56, note: 'objects side by side on the desk (x 4.4 … 5.6)'},
	'desk.orbit': {pos: [5.25, 2.0, -0.6], look: [4.6, 1.75, -3.6], fov: 48, note: 'low three-quarter on the phone; bubbles y 1.68 – 2.08'},
	'chair': {pos: [3.7, 2.15, -2.05], look: [1.85, 1.25, -5.9], fov: 58, note: 'the dental chair, dentist + certificate; lamp below the band'},
	'dentist': {pos: [3.9, 1.9, -2.3], look: [1.9, 1.5, -5.8], fov: 52, note: 'over the dentist at work'},
	'sign': {pos: [3.4, 3.9, 6.4], look: [3.4, 3.85, -1.9], fov: 42, note: 'the shop sign, centred below the band'},
	'site.phone': {pos: [3.62, 2.35, 5.9], look: [3.6, 1.6, 2.6], fov: 40, note: 'a hand phone in front of our clinic (phone at [3.6, 1.4, 2.6])'},
	'home.bed': {pos: [H + 1.4, 2.3, 6.4], look: [H - 0.6, 1.15, -0.8], fov: 44, note: 'Sara on the bed, window + lamp; a card fits at y 1260'},
	'home.panel': {pos: [H + 1.5, 2.1, 4.4], look: [H - 0.75, 1.15, -0.5], fov: 40, note: 'Sara on the bed in a split panel'},
	'hand.phone': {pos: [H + 0.25, 1.62, 4.75], look: [H + 0.2, 1.52, 1.6], fov: 40, note: "a phone in Sara's hand (phone at home [0.2, 1.25, 1.75])"},
	'desk.panel': {pos: [4.55, 2.4, -1.2], look: [4.45, 1.55, -4.2], fov: 50, note: 'the desk in a split panel'},
};

// ---------- value helpers ----------
type Num = number | {ramp: [number, number]; from?: number; to?: number; ease?: 'inout' | 'linear' | 'out'} | {pulse: [number, number]; amp?: number; base?: number} | {wave: number; amp: number; base?: number} | {step: number; from: unknown; to: unknown};
type Vec = V3 | {a: string; d?: V3} | {step: number; from: Vec; to: Vec};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EASE = {inout: Easing.inOut(Easing.cubic), out: Easing.out(Easing.cubic), linear: (u: number) => u};

const num = (v: Num | undefined, t: number, dflt = 0): number => {
	if (v === undefined) return dflt;
	if (typeof v === 'number') return v;
	if ('ramp' in v) {
		const u = interpolate(t, v.ramp, [0, 1], clamp);
		return (v.from ?? 0) + ((v.to ?? 1) - (v.from ?? 0)) * EASE[v.ease ?? 'linear'](u);
	}
	if ('pulse' in v) return (v.base ?? 0) + (v.amp ?? 1) * Math.sin(Math.PI * interpolate(t, v.pulse, [0, 1], clamp));
	if ('wave' in v) return (v.base ?? 0) + v.amp * Math.sin(t * v.wave);
	return (t >= v.step ? v.to : v.from) as number;
};
const any = <T,>(v: T | {step: number; from: T; to: T}, t: number): T =>
	v && typeof v === 'object' && 'step' in (v as object) ? (t >= (v as {step: number}).step ? (v as {to: T}).to : (v as {from: T}).from) : (v as T);
const vec = (v: Vec, t: number): V3 => {
	if (Array.isArray(v)) return v;
	if ('step' in v) return vec(t >= v.step ? v.to : v.from, t);
	const a = ANCHORS[v.a];
	if (!a) throw new Error(`unknown anchor "${v.a}" (anchors: ${Object.keys(ANCHORS).join(', ')})`);
	const d = v.d ?? [0, 0, 0];
	return [a[0] + d[0], a[1] + d[1], a[2] + d[2]];
};
const colour = (c: string) => (c === 'coral' ? PAL.coral : c === 'green' ? PAL.green : c === 'white' ? '#FFFFFF' : c);
const add = (a: V3, b: V3 = [0, 0, 0]): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ---------- spec types (as written by tools/specs.mjs: every time already in seconds) ----------
type ArmSpec = keyof typeof ARMS | {sh: [Num, Num, Num]; el: Num};
type Path = {pts: [number, number, number][]; face?: 'path' | number; step?: number};
export type CastSpec = {
	look: string | Look; p?: Vec; path?: Path; rotY?: Num; pose?: 'stand' | 'sit'; seat?: number;
	armL?: ArmSpec; armR?: ArmSpec; headPitch?: Num; headYaw?: Num; hold?: 'phone';
	/** shown from / until (s); `slot: 'chair'` seats the figure in our dental chair */
	from?: number; until?: number; slot?: 'chair';
};
type ChatSpec = {
	header: string; msgs: {out: boolean; text: string; time: string; at?: number}[];
	status?: string | {step: number; from: string; to: string}; chip?: {at: number; text: string};
	buttons?: {at: number; labels: [string, string]}; pressAt?: number;
};
export type PropSpec =
	| {type: 'ring'; p?: Vec; follow?: number; y?: number; color: string; g?: Num; r?: Num}
	| {type: 'badge'; p: Vec; at: number; n?: string}
	| {type: 'bubble'; p: Vec; at: number; until?: number; label: string; check?: boolean; w?: number}
	| {type: 'doorTag'; p: Vec; at: number; label?: string}
	| {type: 'gift'; p: Vec; at: number; color?: string}
	| {type: 'calendar'; p: Vec; r?: V3; pages: {big: string; small: string; circle?: boolean}[]; flips: number[]}
	| {type: 'price'; p: Vec; price: string; color: string; old?: boolean; riseAt?: number; hideAt?: number; w?: number}
	| {type: 'shards'; p: Vec; at: number; color: string; n?: number; size?: number}
	| {type: 'handPhone'; p: V3; r?: V3; chat?: ChatSpec; site?: {name: string; pickAt: number; bookAt: number}; thumb?: Num};
type KeySpec = {t: number; pos?: Vec; look?: Vec; fov?: number; preset?: string; d?: V3; dl?: V3};
type WorldSpec = {
	set: 'street' | 'home';
	/** street: our clinic's state (Clinic props; values may move) */
	our?: {lit?: Num; phoneLit?: Num; clock?: Num; lampOn?: Num; signFlip?: Num; label2?: string};
	/** home: the bedside lamp (0..1) */
	lamp?: number;
	cast?: CastSpec[];
	props?: PropSpec[];
};
type PanelSpec = WorldSpec & {env: Env; cam: KeySpec[]};
export type ShotSpec = WorldSpec & {
	id: string; start: number; env: Env; in?: Exclude<TransitionKind, 'cut'>; cam?: KeySpec[];
	panels?: PanelSpec[]; cards?: Card[]; end?: {glowAt: number; spec: EndCardSpec};
};
export type FilmSpec = {
	durationSec: number;
	words: Word[];
	tones: Record<number, Tone>;
	shots: ShotSpec[];
	cues: LCueSpec[];
};

// ---------- builders ----------
const key = (k: KeySpec): CamKey => {
	const p = k.preset ? PRESETS[k.preset] : undefined;
	if (k.preset && !p) throw new Error(`unknown camera preset "${k.preset}" (presets: ${Object.keys(PRESETS).join(', ')})`);
	const pos = k.pos ? vec(k.pos, k.t) : add(p!.pos, k.d);
	const look = k.look ? vec(k.look, k.t) : add(p!.look, k.dl);
	return {t: k.t, pos, look, fov: k.fov ?? p?.fov};
};
const arm = (a: ArmSpec | undefined, t: number): Arm | undefined =>
	a === undefined ? undefined : typeof a === 'string' ? ARMS[a] : {sh: [num(a.sh[0], t), num(a.sh[1], t), num(a.sh[2], t)], el: num(a.el, t)};

/** where a path puts its walker at t: position, heading, moving */
const walkAt = (path: Path, t: number) => {
	const pts = path.pts;
	const head = (a: number[], b: number[]) => Math.atan2(b[1] - a[1], b[2] - a[2]);
	let x = pts[0][1], z = pts[0][2], h = head(pts[0], pts[1]), on = false;
	if (t > pts[0][0]) {
		const n = pts.length;
		[x, z, h] = [pts[n - 1][1], pts[n - 1][2], head(pts[n - 2], pts[n - 1])];
		for (let k = 0; k < n - 1; k++) {
			const [t0, x0, z0] = pts[k];
			const [t1, x1, z1] = pts[k + 1];
			if (t <= t1) {
				const u = (t - t0) / (t1 - t0);
				[x, z, h, on] = [x0 + (x1 - x0) * u, z0 + (z1 - z0) * u, head(pts[k], pts[k + 1]), true];
				break;
			}
		}
	}
	return {x, z, h: typeof path.face === 'number' ? path.face : h, on};
};
const visible = (c: {from?: number; until?: number}, t: number) => (c.from === undefined || t >= c.from) && (c.until === undefined || t < c.until);
/** a cast member's ground position at t (rings follow it) */
const groundOf = (c: CastSpec, t: number): V3 => {
	if (c.slot === 'chair') return [OUR.chair[0] + 0.1, 0.2, OUR.chair[2] + 0.1];
	if (c.path) {
		const w = walkAt(c.path, t);
		return [w.x, 0.17, w.z];
	}
	const p = vec(c.p ?? [0, 0, 0], t);
	return [p[0], 0.17, p[2]];
};

const figure = (c: CastSpec, t: number, k: number, inChair = false) => {
	const look = typeof c.look === 'string' ? LOOKS[c.look] : c.look;
	if (!look) throw new Error(`unknown look "${c.look}" (looks: ${Object.keys(LOOKS).join(', ')})`);
	const w = c.path ? walkAt(c.path, t) : undefined;
	const p: V3 = inChair ? [0, 0, 0] : w ? [w.x, 0.16, w.z] : vec(c.p ?? [0, 0, 0], t);
	return (
		<Figure
			key={k}
			p={p}
			rotY={w ? w.h : num(c.rotY, t)}
			look={look}
			pose={c.pose}
			seat={c.seat}
			walk={w?.on ? t * (c.path!.step ?? 10) : 0}
			armL={arm(c.armL, t)}
			armR={arm(c.armR, t)}
			headPitch={num(c.headPitch, t)}
			headYaw={num(c.headYaw, t)}
			hold={c.hold === 'phone' ? <Phone lit={1} r={[-0.9, 0, 0]} /> : undefined}
		/>
	);
};

const chatAt = (c: ChatSpec, t: number): {state: ChatState; key: string} => {
	const msgs = c.msgs.filter((m) => m.at === undefined || t >= m.at).map(({out, text, time}) => ({out, text, time}));
	const chip = c.chip && t >= c.chip.at ? c.chip.text : undefined;
	const buttons = c.buttons && t >= c.buttons.at ? c.buttons.labels : undefined;
	const pressed = c.pressAt !== undefined && t >= c.pressAt;
	const status = c.status === undefined ? '' : any(c.status, t);
	return {state: {header: c.header, status, msgs, chip, buttons, pressed}, key: `${msgs.length}${!!chip}${!!buttons}${pressed}${status}`};
};

const prop = (s: PropSpec, t: number, k: number, cast: CastSpec[]): React.ReactNode => {
	switch (s.type) {
		case 'ring': {
			const who = s.follow !== undefined ? pickFollow(cast, s.follow, t) : undefined;
			const g = who ? groundOf(who, t) : undefined;
			const p: V3 = g ? [g[0], who!.slot ? g[1] : s.y ?? g[1], g[2]] : vec(s.p!, t);
			return <Ring key={k} p={p} color={colour(s.color)} g={num(s.g, t, 1)} r={num(s.r, t, 0.75)} />;
		}
		case 'badge':
			return <Badge key={k} p={vec(s.p, t)} t={t} at={s.at} n={s.n} />;
		case 'bubble':
			return <Bubble3D key={k} p={vec(s.p, t)} t={t} at={s.at} until={s.until} label={s.label} check={s.check} w={s.w} />;
		case 'doorTag':
			return <DoorTag key={k} p={vec(s.p, t)} t={t} at={s.at} label={s.label} />;
		case 'gift':
			return <GiftBox key={k} p={vec(s.p, t)} t={t} at={s.at} color={s.color} />;
		case 'calendar':
			return <DeskCalendar key={k} p={vec(s.p, t)} r={s.r} t={t} pages={s.pages} flips={s.flips} />;
		case 'price':
			return <PriceSign key={k} p={vec(s.p, t)} price={s.price} color={colour(s.color)} old={s.old} t={t} riseAt={s.riseAt} hideAt={s.hideAt} w={s.w} />;
		case 'shards':
			return <Shards key={k} p={vec(s.p, t)} t={t} at={s.at} color={colour(s.color)} n={s.n} size={s.size} />;
		case 'handPhone': {
			const thumb = num(s.thumb, t);
			if (s.site) {
				const picked = t >= s.site.pickAt ? 1 : -1;
				const booked = t >= s.site.bookAt;
				return <HandPhone key={k} p={s.p} r={s.r} screen={siteDraw(s.site.name, picked, booked)} chatKey={`site-${picked}-${booked}`} thumb={thumb} />;
			}
			const c = chatAt(s.chat!, t);
			return <HandPhone key={k} p={s.p} r={s.r} chat={c.state} chatKey={c.key} thumb={thumb} />;
		}
	}
};
/** the cast member a ring follows: the indexed one, or (when it is hidden) the next one with the same look */
const pickFollow = (cast: CastSpec[], i: number, t: number): CastSpec => {
	const c = cast[i];
	if (visible(c, t)) return c;
	return cast.find((o) => o !== c && o.look === c.look && visible(o, t)) ?? c;
};

const world = (w: WorldSpec, env: Env) => (t: number): React.ReactNode => {
	const cast = w.cast ?? [];
	const seated = cast.find((c) => c.slot === 'chair' && visible(c, t));
	const people = cast.map((c, k) => (c.slot || !visible(c, t) ? null : figure(c, t, k)));
	const things = (w.props ?? []).map((s, k) => prop(s, t, 100 + k, cast));
	if (w.set === 'home') return <HomeSet env={env} lamp={w.lamp}>{people}{things}</HomeSet>;
	const o = w.our ?? {};
	return (
		<StreetSet
			env={env}
			our={{
				lit: num(o.lit, t, 1), phoneLit: num(o.phoneLit, t), clock: num(o.clock, t, 10), lampOn: num(o.lampOn, t),
				signFlip: num(o.signFlip, t), label2: o.label2,
				patient: seated ? <group position={[0, 0, 0.12]}>{figure(seated, t, 0, true)}</group> : undefined,
			}}
		>
			{people}
			{things}
		</StreetSet>
	);
};

/** scenes.gen.json → the film's words, tones, shots and cues */
export const fromSpecs = (spec: FilmSpec): FilmSpec & {shots: Shot[]} & {cues: LCueSpec[]} => {
	const shots: Shot[] = spec.shots.map((s) => {
		const shot: Shot = {id: s.id, start: s.start, env: s.env};
		if (s.in) shot.in = {kind: s.in};
		if (s.cam) shot.cam = s.cam.map(key);
		if (s.cards) shot.cards = s.cards;
		if (s.end) shot.end = s.end;
		if (s.panels) shot.panels = s.panels.map((p): Panel3D => ({env: p.env, cam: p.cam.map(key), world: world(p, p.env)}));
		else if (!s.end) shot.world = world(s, s.env);
		return shot;
	});
	return {...spec, shots} as FilmSpec & {shots: Shot[]};
};
