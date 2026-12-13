// Sound RULES of cozy-toon (style.md §11): voice + effects, no music (user, 2026-12-13). The style owns no sound
// files: each video picks its own (Soundza, DECISIONS.md) in `videos/<slug>/sfx/` with a manifest (peaks from
// tools/sfx_peaks.py) and an `index.ts` that maps roles to sounds.
//
// The style decides WHEN a sound may happen and under which ROLE, by reading what each shot draws frame by frame:
//   - 'dissolve' on every place change (the cut frame); hard cuts stay silent;
//   - a `Symbol` popping: 'pop.<icon>' (falls back to 'pop'); its red strike: 'cross';
//   - a card popping (`SearchBar`, `ResultCard`, `WebCard`): 'card'; a `PriceTag`: 'price';
//   - a ✓ landing on a card (`WebCard` checks going up, a `ResultCard` mark turning ok): 'check';
//   - a `Poof` starting: 'poof'.
// Story actions the picture alone can't tell (taps, typing, ticks, whooshes) are listed by the video: `film.cues`.
// The video decides WHAT plays: `film.sound` maps roles to sounds (a list rotates; a missing role stays silent).
import React from 'react';
import {PriceTag, ResultCard, SearchBar, WebCard} from './cards';
import {Poof, Symbol} from './symbols';

/** Style-wide SFX level against the VO (the approved styles' value: SFX ≈ 14 dB under the voice). */
export const SFX_LEVEL = 0.25;
const FPS = 30;

/** One sound as the video supplies it. peak = seconds to the file's loudest moment; skip = seconds cut from its start. */
export type SSfx = {src: string; peak: number; gain: number; maxDur?: number; skip?: number};
export type SoundBook = Partial<Record<string, SSfx | SSfx[]>>;
/** A story action the video wants heard: role + absolute time of the hit (s); gain multiplies the sound's own. */
export type CueSpec = {role: string; at: number; gain?: number};
export type Cue = {sfx: SSfx; hit: number; gain: number; role: string};

/** what a shot draws at one frame: its scene and its fx, as React elements (nothing is rendered) */
export type DrawAt = (shot: number, frame: number) => React.ReactNode[];

type Seen = {k: number; cross: number; checks: number; ok: boolean};

/** pop (0 → 1 over 6 frames) is at its fullest ≈ 2.6 frames after the first frame it shows */
const POP_HIT = 2 / FPS;
/** s: the same placed role closer than this plays once */
const MIN_GAP = 0.25;

const walk = (node: React.ReactNode, out: {role: string; key: string; k: number; cross: number; checks: number; ok: boolean}[]): void => {
	if (Array.isArray(node)) return node.forEach((n) => walk(n, out));
	if (!React.isValidElement(node)) return;
	const p = node.props as Record<string, unknown> & {children?: React.ReactNode};
	const k = typeof p.k === 'number' ? p.k : 0;
	const base = {k, cross: (p.cross as number) ?? 0, checks: (p.checks as number) ?? 0, ok: p.mark === 'ok'};
	if (node.type === Symbol) out.push({role: `pop.${p.icon as string}`, key: `S${p.icon}${p.text ?? ''}`, ...base});
	else if (node.type === Poof) out.push({role: 'poof', key: 'P', ...base});
	else if (node.type === PriceTag) out.push({role: 'price', key: `T${p.text}`, ...base});
	else if (node.type === SearchBar || node.type === ResultCard || node.type === WebCard) out.push({role: 'card', key: `C${p.title ?? p.text}`, ...base});
	walk(p.children, out);
};

/** Every cue of the film in absolute seconds, sorted. `cuts` = first frame of each shot, `end` = last frame + 1. */
export const planCues = (n: number, dissolves: boolean[], cuts: number[], end: number, drawAt: DrawAt, sound: SoundBook, cues: CueSpec[] = []): Cue[] => {
	const events: CueSpec[] = [];
	const last: Record<string, number> = {};
	const add = (role: string, frame: number, dt = 0) => {
		// the same role within MIN_GAP is heard once (a ring of seven poofs, ✓ landing every 0.15 s)
		if (last[role] !== undefined && frame - last[role] < MIN_GAP * FPS) return;
		last[role] = frame;
		events.push({role, at: frame / FPS + dt});
	};
	for (let i = 0; i < n; i++) {
		if (i > 0 && dissolves[i]) add('dissolve', cuts[i]);
		// marks are matched frame to frame by kind + order of appearance in the drawing
		let prev = new Map<string, Seen>();
		for (let f = cuts[i]; f < (cuts[i + 1] ?? end); f++) {
			const found: Parameters<typeof walk>[1] = [];
			walk(drawAt(i, f), found);
			const cur = new Map<string, Seen>();
			const count: Record<string, number> = {};
			for (const m of found) {
				const key = `${m.key}#${(count[m.key] = (count[m.key] ?? -1) + 1)}`;
				cur.set(key, m);
				const was = prev.get(key);
				// a pop starts: k shows its first step (1/6 for symbols and cards; 0.1 for a poof)
				if (m.k > 0 && m.k <= 0.2 && (!was || was.k === 0 || was.k > m.k)) add(m.role, f, m.role === 'poof' ? 0 : POP_HIT);
				if (m.cross > 0 && (!was || was.cross === 0)) add('cross', f, 0.1);
				if (was && m.checks > was.checks) add('check', f);
				if (was && m.ok && !was.ok) add('check', f);
			}
			prev = cur;
		}
	}
	events.push(...cues);
	const uses: Record<string, number> = {};
	const pick = (role: string): SSfx | undefined => {
		const v = sound[role] ?? (role.startsWith('pop.') ? sound.pop : undefined);
		if (!v) return undefined;
		if (!Array.isArray(v)) return v;
		const k = (uses[role] = (uses[role] ?? -1) + 1);
		return v[k % v.length];
	};
	const out: Cue[] = [];
	for (const e of events.sort((a, b) => a.at - b.at)) {
		const sfx = pick(e.role);
		if (sfx) out.push({sfx, hit: e.at, gain: sfx.gain * (e.gain ?? 1) * SFX_LEVEL, role: e.role});
	}
	return out;
};
