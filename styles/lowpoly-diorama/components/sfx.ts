// Sound RULES of lowpoly-diorama (style.md §11): SFX only, no music bed (user, 2026-12-10).
// The style owns no sound files: each video picks its own from the Soundza MCP and keeps them in
// `videos/<slug>/sfx/` with a manifest (peak offsets from tools/sfx_peaks.py) — DECISIONS.md.
//
// The style decides WHEN a sound may happen and under which ROLE:
//   - transitions: 'cut.<kind>' from each shot's `in` (cut and move stay silent), hit by HIT below;
//   - notification cards: 'card.<icon>' when a card pops (its `from`);
//   - story actions: the video lists them in `film.cues` ({role, at}), each on its action word;
//   - the end card: 'end.glow' when its phone lights.
// The video decides WHAT plays: `film.sound` maps roles to sounds (a list rotates; a missing role stays silent).
import type {LFilm, TransitionKind} from './LowpolyFilm';
import {DUR} from './LowpolyFilm';

/** Style-wide SFX level against the VO (same as the other approved styles: SFX ≈ 14 dB under the VO). */
export const SFX_LEVEL = 0.25;

/** One sound as the video supplies it. peak = seconds to the file's loudest moment; skip = seconds cut from its start. */
export type LSfx = {src: string; peak: number; gain: number; maxDur?: number; skip?: number};
export type LSoundBook = Partial<Record<string, LSfx | LSfx[]>>;
/** A story action the video wants heard: role + absolute time of the hit (s). */
export type LCueSpec = {role: string; at: number; gain?: number};
export type LCue = {sfx: LSfx; hit: number; gain: number; role: string};

/** Where each transition sounds, relative to the new shot's start (§8). A function: DUR lives in the engine,
 *  which imports this file (no module-load reads across the cycle). */
export const hitOf = (kind: Exclude<TransitionKind, 'cut'>): number =>
	({
		fly: -0.05, // fastest push + strongest blur sit just before the cut
		dissolve: DUR.dissolve / 2, // the wash peaks mid-way
		split: 0.12, // panels are fastest at the start (ease-out)
		white: -DUR.white / 2, // the frame turns white
	})[kind];

/** Every cue of the film in absolute seconds, sorted. */
export const planCues = (film: LFilm, sound: LSoundBook): LCue[] => {
	const uses: Record<string, number> = {};
	const pick = (role: string): LSfx | undefined => {
		const v = sound[role];
		if (!v) return undefined;
		if (!Array.isArray(v)) return v;
		const k = (uses[role] = (uses[role] ?? -1) + 1);
		return v[k % v.length];
	};
	const events: LCueSpec[] = [];
	film.shots.forEach((s, i) => {
		const kind = s.in?.kind ?? 'cut';
		if (i > 0 && kind !== 'cut') events.push({role: `cut.${kind}`, at: s.start + hitOf(kind)});
		(s.cards ?? []).forEach((c) => events.push({role: `card.${c.icon ?? 'chat'}`, at: c.from + 0.05}));
		if (s.end) events.push({role: 'end.glow', at: s.end.glowAt});
	});
	events.push(...(film.cues ?? []));
	const cues: LCue[] = [];
	for (const e of events.sort((a, b) => a.at - b.at)) {
		const sfx = pick(e.role);
		if (sfx) cues.push({sfx, hit: e.at, gain: sfx.gain * (e.gain ?? 1) * SFX_LEVEL, role: e.role});
	}
	return cues;
};
