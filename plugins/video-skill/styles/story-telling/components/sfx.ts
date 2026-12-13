// Sound RULES of story-telling (style.md §11): voice + effects, no music bed (reference measured; user's choice
// for every approved style). The style owns no sound files: each video picks its own (Soundza, DECISIONS.md) and
// keeps them in `videos/<slug>/sfx/` with a manifest (peaks from tools/sfx_peaks.py).
//
// The style decides WHEN a sound may happen and under which ROLE:
//   - 'cut.flash' on every flash cut (plain cuts stay silent), on the cut frame: the white is strongest there;
//   - 'label', 'badge.ok', 'badge.no', 'glyph' when a mark pops: found by reading each shot's `marks`,
//     so a video never lists them by hand;
//   - story actions: the video lists them in `film.cues` ({role, at}), each on its action word.
// The video decides WHAT plays: `film.sound` maps roles to sounds (a list rotates; a missing role stays silent).
import React from 'react';
import {Badge, Glyph, Tag} from './overlay';
import type {Ctx, Shot, Word} from './StoryFilm';

/** Style-wide SFX level against the VO (the approved styles' value: SFX ≈ 14 dB under the voice). */
export const SFX_LEVEL = 0.25;

/** One sound as the video supplies it. peak = seconds to the file's loudest moment; skip = seconds cut from its start. */
export type SSfx = {src: string; peak: number; gain: number; maxDur?: number; skip?: number};
export type SoundBook = Partial<Record<string, SSfx | SSfx[]>>;
/** A story action the video wants heard: role + absolute time of the hit (s); gain multiplies the sound's own. */
export type CueSpec = {role: string; at: number; gain?: number};
export type Cue = {sfx: SSfx; hit: number; gain: number; role: string};

const FPS = 30;
/** A mark's pop is fullest on its 2nd frame (overlay.tsx: 0.2 → 1.06 in 3 frames). */
const MARK_HIT = 1 / FPS;

/** Every Tag / Badge / Glyph a shot shows, with the frame it pops. Reads the elements, renders nothing. */
const marksOf = (shot: Shot, from: number, to: number, words: Word[], w: number, h: number): CueSpec[] => {
	if (!shot.marks) return [];
	const seen = new Map<string, CueSpec>();
	const walk = (node: React.ReactNode): void => {
		if (Array.isArray(node)) return node.forEach(walk);
		if (!React.isValidElement(node)) return;
		const p = node.props as {from?: number; kind?: string; text?: string; ch?: string; children?: React.ReactNode};
		const role = node.type === Tag ? 'label' : node.type === Badge ? `badge.${p.kind}` : node.type === Glyph ? 'glyph' : null;
		if (role && p.from !== undefined && p.from >= from && p.from < to) seen.set(`${role}@${p.from}`, {role, at: p.from / FPS + MARK_HIT});
		walk(p.children);
	};
	for (let frame = from; frame < to; frame++) {
		const ctx: Ctx = {t: frame / FPS, frame, px: () => [0, 0], at: (i, dt = 0) => Math.round((words[i].t + dt) * FPS), w, h, k: (frame - from) / Math.max(1, to - from), land: w > h};
		walk(shot.marks(ctx));
	}
	return [...seen.values()];
};

/** Every cue of the film in absolute seconds, sorted. `cuts` = first frame of each shot, `end` = last frame + 1. */
export const planCues = (shots: Shot[], words: Word[], cuts: number[], end: number, sound: SoundBook, cues: CueSpec[] = [], size = {w: 1080, h: 1920}): Cue[] => {
	const uses: Record<string, number> = {};
	const pick = (role: string): SSfx | undefined => {
		const v = sound[role];
		if (!v) return undefined;
		if (!Array.isArray(v)) return v;
		const k = (uses[role] = (uses[role] ?? -1) + 1);
		return v[k % v.length];
	};
	const events: CueSpec[] = [];
	shots.forEach((s, i) => {
		if (i > 0 && s.cut !== 'plain') events.push({role: 'cut.flash', at: cuts[i] / FPS});
		events.push(...marksOf(s, cuts[i], cuts[i + 1] ?? end, words, size.w, size.h));
	});
	events.push(...cues);
	const out: Cue[] = [];
	for (const e of events.sort((a, b) => a.at - b.at)) {
		const sfx = pick(e.role);
		if (sfx) out.push({sfx, hit: e.at, gain: sfx.gain * (e.gain ?? 1) * SFX_LEVEL, role: e.role});
	}
	return out;
};
