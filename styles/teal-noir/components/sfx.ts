// Sound RULES of teal-noir (style.md §11): SFX only, no music bed (user, 2026-12-09, after sound draft v01).
// The style owns no sound files: each video picks its own from the Soundza MCP and keeps them in
// `videos/<slug>/sfx/` with a manifest (peak offsets from tools/sfx_peaks.py).
//
// The style decides WHEN a sound may happen and under which ROLE:
//   - scene changes: 'cut.<kind>' for every TTransition kind, hit where the move is fastest (cutHit);
//   - entrances: 'obj.drop' only (a drop lands; rises, pops and slides stay silent: density, §11);
//   - object actions: the roles in ACTIONS, timed from the scene's `object.at`;
//   - the end dive: 'end.whoosh' as the camera pushes in, 'end.hit' when the sphere covers the frame.
// The video decides WHAT plays: `film.sound` maps roles to sounds.
import type {TFilm, TTransition} from './TealFilm';
import {TT} from './TealFilm';

/**
 * Style-wide SFX level against the VO (style.md §11, 0.6.0): every cue's amplitude is multiplied by
 * this on top of the video's own gains, i.e. SFX −6 dB from draft v01 (user, 2026-12-09: "reduce the sfx volume").
 * The video's gains set the balance between sounds; this sets how far the whole SFX layer sits under the VO.
 */
export const SFX_LEVEL = 0.25;

/** One sound as the video supplies it. peak = seconds to the file's loudest moment.
 *  skip = seconds cut from the file's start (e.g. to shorten a long reverse swell). */
export type TSfx = {src: string; peak: number; gain: number; maxDur?: number; skip?: number};
export type TSoundBook = Partial<Record<string, TSfx | TSfx[]>>;
type Event = {role: string; hit: number; gain?: number};
export type TCue = {sfx: TSfx; hit: number; gain: number; role: string};

/**
 * Where each scene change sounds, relative to the change T (the new scene's first word). Ease-in-out
 * kinds peak mid-window (T − lead + dur / 2); the teal wipe covers the frame at T; the mosaic's
 * glitch is centred on T; the zoom accelerates (scale ∝ e²) so its swell ends just after T.
 */
export const cutHit = (kind: TTransition, T: number): number => {
	if (kind === 'tealWipe' || kind === 'mosaic') return T;
	if (kind === 'zoom') return T + 0.05;
	const w = TT[kind];
	return T - w.lead + w.dur / 2;
};

/** Object actions (seconds after the scene start). Defaults mirror the objects' own. */
const n = (at: Record<string, number>, k: string, d: number) => at[k] ?? d;
const run = (role: string, t0: number, k: number, step: number, gain = 0.7): Event[] =>
	Array.from({length: k}, (_, i) => ({role, hit: t0 + i * step, gain}));
export const ACTIONS: Record<string, (at: Record<string, number>) => Event[]> = {
	phoneOpen: (at) => [{role: 'light', hit: n(at, 'openAt', 1)}],
	cinemaPhone: (at) => [{role: 'clap', hit: n(at, 'clapAt', 1.5)}],
	sameSites: (at) => [{role: 'snap', hit: n(at, 'snapAt', 1) + 0.3}],
	staticPage: (at) => [{role: 'tick', hit: n(at, 'pauseAt', 0.35) + 0.1}, ...run('tick', n(at, 'pileAt', 1) + 0.05, 3, 0.22, 0.55)],
	pageClose: (at) => [{role: 'click', hit: n(at, 'closeAt', 1)}, {role: 'drop', hit: n(at, 'dimAt', 2) + 0.35}],
	siteLayers: (at) => [{role: 'layers', hit: n(at, 'moveAt', 1) + 0.3}, ...run('tick', n(at, 'scrollAt', 1.5) + 0.1, 4, 0.2, 0.45)],
	shotByShot: (at) => [{role: 'shutter', hit: n(at, 'shot1', 1)}, {role: 'shutter', hit: n(at, 'shot2', 2)}],
	contactCards: (at) => [{role: 'pop', hit: n(at, 'addrAt', 0.3) + 0.15}, {role: 'pop', hit: n(at, 'numAt', 1) + 0.15}],
	bookButton: (at) => [{role: 'tap', hit: n(at, 'tapAt', 1)}, {role: 'check', hit: n(at, 'tapAt', 1) + 0.2}],
	trustBadge: (at) => [{role: 'check', hit: n(at, 'trustAt', 1) + 0.1}, {role: 'pop', hit: n(at, 'trustAt', 1) + 0.45, gain: 0.6}],
	phoneSphere: (at) => [{role: 'light', hit: n(at, 'faceAt', 1) + 0.1}],
	commentBubble: (at) => [...run('key', n(at, 'typeAt', 0.4), 5, 0.1, 0.8), {role: 'send', hit: n(at, 'sendAt', 1.2) + 0.05}],
	shareSend: (at) => [
		{role: 'fly', hit: n(at, 'landAt', 2) - 0.45},
		{role: 'pop', hit: n(at, 'landAt', 2)},
		{role: 'pop', hit: n(at, 'landAt', 2) + 0.18, gain: 0.8},
		{role: 'pop', hit: n(at, 'landAt', 2) + 0.32, gain: 0.7},
	],
};

/** The end dive (§8): starts 0.25 s after the last word; the sphere covers the frame ≈ 0.62 s later. */
export const endHit = (film: TFilm) => film.words[film.words.length - 1].end + 0.87;

/** Every cue of the film in absolute seconds. */
export const planTCues = (film: TFilm, sound: TSoundBook): TCue[] => {
	const uses: Record<string, number> = {};
	const pick = (role: string): TSfx | undefined => {
		const v = sound[role];
		if (!v) return undefined;
		if (!Array.isArray(v)) return v;
		const k = (uses[role] = (uses[role] ?? -1) + 1);
		return v[k % v.length];
	};
	const words = film.words;
	const events: Event[] = [];
	film.scenes.forEach((sc, i) => {
		const T = sc.first === 0 ? 0 : words[sc.first].t;
		if (i > 0) {
			const kind = sc.transition ?? 'whip';
			events.push({role: `cut.${kind}`, hit: cutHit(kind, T)});
		}
		if (sc.object) {
			if ((sc.object.enter ?? 'pop') === 'drop') events.push({role: 'obj.drop', hit: T + 0.32});
			events.push(...(ACTIONS[sc.object.name]?.(sc.object.at ?? {}) ?? []).map((e) => ({...e, hit: T + e.hit})));
		}
	});
	events.push({role: 'end.whoosh', hit: endHit(film) - 0.35}, {role: 'end.hit', hit: endHit(film)});
	const cues: TCue[] = [];
	for (const e of events) {
		const sfx = pick(e.role);
		if (sfx) cues.push({sfx, hit: e.hit, gain: sfx.gain * (e.gain ?? 1) * SFX_LEVEL, role: e.role});
	}
	return cues.sort((a, b) => a.hit - b.hit);
};
