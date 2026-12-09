// Sound RULES of the style (style.md §11): SFX only, no music bed (user, 2026-12-08).
// The style owns no sound files: each video picks its own from the Soundza MCP and keeps them
// in `videos/<slug>/sfx/` with a manifest (peak offsets from tools/sfx_peaks.py).
//
// The style decides WHEN a sound may happen and under which ROLE:
//   - scene changes: 'cut.zoom', 'cut.push', 'cut.swipe', 'cut.chapter' (the hard cut that switches the ground);
//   - entrances: 'title.in' (the title box grows), 'obj.in' (the hero object pops);
//   - object actions: the roles in ACTIONS, timed from the scene's `object.at`;
//   - type effects: 'strike', 'count.tick' / 'count.land', 'select' (a selection box draws).
// The video decides WHAT plays: `film.sound` maps roles to sounds. A role with no sound stays silent.
import type {KFilm, KTransition} from './KineticFilm';
import {KT} from './KineticFilm';

/**
 * Style-wide SFX level (style.md §11, since 0.8.0, user 2026-12-09): every cue's amplitude is
 * multiplied by this on top of the video's own gains, i.e. SFX −65 % (≈ −9.1 dB). The video's
 * gains set the balance between sounds; this sets how far the whole SFX layer sits under the VO.
 */
export const SFX_LEVEL = 0.35;

/** One sound as the video supplies it. peak = seconds to the file's loudest moment. */
export type KSfx = {src: string; peak: number; gain: number; maxDur?: number};
/** A role may hold several sounds: successive uses rotate through them. */
export type KSoundBook = Partial<Record<string, KSfx | KSfx[]>>;
type Event = {role: string; hit: number; gain?: number};
export type KCue = {sfx: KSfx; hit: number; gain: number; role: string};

/**
 * Where each scene change sounds, relative to the change T. Push and swipe ease in-out, so the
 * old scene moves fastest in the middle of its window (T − lead + dur / 2); the zoom accelerates
 * (scale grows with e²), so its whoosh peaks late. A chapter cut hits on the frame.
 */
const cutEvents = (kind: KTransition, T: number, chapter: boolean): Event[] => {
	if (chapter) return [{role: 'cut.chapter', hit: T}];
	if (kind === 'zoom') return [{role: 'cut.zoom', hit: T + 0.08}];
	if (kind === 'push' || kind === 'swipe') return [{role: `cut.${kind}`, hit: T - KT[kind].lead + KT[kind].dur / 2}];
	return [];
};

/** Object actions (seconds after the scene start). Defaults mirror the objects' own. */
const n = (at: Record<string, number>, k: string, d: number) => at[k] ?? d;
export const ACTIONS: Record<string, (at: Record<string, number>) => Event[]> = {
	megaphone: (at) => [{role: 'slash', hit: n(at, 'slashAt', 1) + 0.05}],
	calendarNoShow: (at) => [{role: 'book', hit: n(at, 'bookAt', 0.5) + 0.1}, {role: 'x', hit: n(at, 'xAt', 1.5) + 0.08}],
	bell: (at) => [{role: 'bell', hit: n(at, 'ringAt', 1)}],
	phoneReminder: (at) => [{role: 'bubble', hit: n(at, 'bubbleAt', 1) + 0.12}],
	barChart: (at) => [{role: 'grow', hit: n(at, 'growAt', 0.4) + 0.1}],
	barChartFull: (at) => [{role: 'grow', hit: n(at, 'growAt', 0.4) + 0.1}],
	browserLogo: (at) => [{role: 'reveal', hit: n(at, 'logoAt', 1)}],
	phoneTap: (at) => [{role: 'tap', hit: n(at, 'tapAt', 1)}],
	deskPhone: (at) => [{role: 'ring', hit: 0.3}, {role: 'slash', hit: n(at, 'slashAt', 1) + 0.05}],
	target: (at) => [{role: 'fly', hit: n(at, 'hitAt', 1) - 0.15, gain: 0.7}, {role: 'hit', hit: n(at, 'hitAt', 1)}],
	calendarGaps: (at) => [{role: 'glow', hit: n(at, 'glowAt', 1)}],
	browserSlots: (at) => [{role: 'glow', hit: n(at, 'glowAt', 1)}],
	newBooking: (at) => [{role: 'tap', hit: n(at, 'fillAt', 1)}],
	comment: (at) => [0, 1, 2].map((i) => ({role: 'key', hit: n(at, 'typeAt', 1) + i * 0.12, gain: 0.8})),
	planePhone: (at) => [{role: 'fly', hit: n(at, 'arriveAt', 1) - 0.2}, {role: 'check', hit: n(at, 'arriveAt', 1) + 0.15}],
	icon: (at) => [
		...(at.slashAt !== undefined ? [{role: 'slash', hit: at.slashAt + 0.05}] : []),
		...(at.glowAt !== undefined ? [{role: 'glow', hit: at.glowAt}] : []),
	],
	share: (at) => [0, 1, 2].map((i) => ({role: 'pop', hit: n(at, 'clinicsAt', 1.4) + i * 0.1 + 0.1, gain: 0.8})),
};

/** A count-up (cubic ease-out, as in Kinetic.tsx) ticks 12 times, denser at the start, and lands. */
const countEvents = (t0: number, t1: number): Event[] => {
	const out: Event[] = [];
	let last = -1;
	for (let k = 1; k < 12; k++) {
		const hit = t0 + (1 - Math.cbrt(1 - k / 12)) * (t1 - t0);
		if (hit - last >= 0.05) out.push({role: 'count.tick', hit, gain: 0.7});
		last = hit;
	}
	out.push({role: 'count.land', hit: t1});
	return out;
};

/** Every cue of the film in absolute seconds. */
export const planKCues = (film: KFilm, kinds: KTransition[], sound: KSoundBook): KCue[] => {
	const uses: Record<string, number> = {};
	const pick = (role: string): KSfx | undefined => {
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
		const chapter = i > 0 && sc.ground !== film.scenes[i - 1].ground;
		if (i > 0) events.push(...cutEvents(kinds[i], T, chapter));
		if (sc.title) events.push({role: 'title.in', hit: T + 0.05});
		if (sc.object) {
			events.push({role: 'obj.in', hit: T + 0.25});
			events.push(...(ACTIONS[sc.object.name]?.(sc.object.at ?? {}) ?? []).map((e) => ({...e, hit: T + e.hit})));
		}
		const toks = [sc.title, sc.head, sc.mid, sc.foot].flatMap((ls) => (ls ?? []).flat());
		for (const tok of toks) {
			const w = words[tok.i];
			if (tok.strikeAt !== undefined) events.push({role: 'strike', hit: tok.strikeAt + 0.05});
			if (tok.count) events.push(...countEvents(w.t, tok.count.end));
			if (tok.box) events.push({role: 'select', hit: w.end + 0.05});
		}
	});
	const cues: KCue[] = [];
	for (const e of events) {
		const sfx = pick(e.role);
		if (sfx) cues.push({sfx, hit: e.hit, gain: sfx.gain * (e.gain ?? 1) * SFX_LEVEL, role: e.role});
	}
	return cues.sort((a, b) => a.hit - b.hit);
};
