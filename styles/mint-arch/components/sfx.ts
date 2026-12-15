// Sound RULES of mint-arch (style.md §11): voice + soft UI sounds, no music (user, 2026-12-14). The style owns no
// sound files: each video picks its own (Soundza, DECISIONS.md) in `videos/<slug>/sfx/` (manifest with peaks from
// tools/sfx_peaks.py, `index.ts` = role → sound).
//
// The style decides WHEN a sound may happen, by reading what each scene draws frame by frame:
//   - a `Pop` starting: its `sfx` role (default 'pop');   - a `Stamp` landing: 'stamp';
//   - a `Tick` drawing: 'check';   - a `Cross` drawing: 'cross';   - a `Notice` sliding in: 'notice';
//   - `Confetti` starting: 'confetti'.
// Crossfades stay silent (the reference has no transition sounds). Story actions the picture can't tell
// (typing, taps, scans, things flying) are listed by the video: `film.cues`.
import React from 'react';
import {Arch, Confetti, Cross, Notice, Phone, Pop, Stamp, Tick} from './stage';

/** SFX level against the VO (soft: ≈ 14 dB under the voice) */
export const SFX_LEVEL = 0.25;
const FPS = 30;

export type SSfx = {src: string; peak: number; gain: number; maxDur?: number; skip?: number};
export type SoundBook = Partial<Record<string, SSfx | SSfx[]>>;
/** a story action: role on spoken word `word`, `dt` seconds after it; gain multiplies the sound's own */
export type CueSpec = {role: string; word: number; dt?: number; gain?: number};
export type Cue = {sfx: SSfx; hit: number; gain: number; role: string};

/** frames from `at` to the moment the eye reads the hit (a pop's overshoot, a stamp's slam) */
const HIT: Record<string, number> = {stamp: 4, check: 2, cross: 1, notice: 3, confetti: 0};
const POP_HIT = 2;
/** s: the same role closer than this plays once (five arches popping 4 frames apart) */
const MIN_GAP = 0.25;

type Ev = {role: string; at: number};
const HOOKED = new Set<unknown>([Arch, Phone]);
const LEAVES = new Set<unknown>([Pop, Stamp, Tick, Cross, Notice, Confetti]);
const walk = (node: React.ReactNode, out: Ev[]): void => {
	if (Array.isArray(node)) return node.forEach((n) => walk(n, out));
	if (!React.isValidElement(node)) return;
	const p = node.props as Record<string, unknown> & {children?: React.ReactNode};
	const at = p.at as number;
	if (node.type === Pop) out.push({role: (p.sfx as string) ?? 'pop', at: at + POP_HIT});
	else if (node.type === Stamp) out.push({role: 'stamp', at: at + HIT.stamp});
	else if (node.type === Tick) out.push({role: 'check', at: at + HIT.check});
	else if (node.type === Cross) out.push({role: 'cross', at: at + HIT.cross});
	else if (node.type === Notice) out.push({role: 'notice', at: at + HIT.notice});
	else if (node.type === Confetti) out.push({role: 'confetti', at});
	if (node.type === Phone) {
		const {x, y, w, h, children} = p as unknown as {x: number; y: number; w: number; h: number; children?: (s: object) => React.ReactNode};
		return walk(children?.({x: x + 16, y: y + 16, w: w - 32, h: h - 32}), out);
	}
	// a plain component of the video (Five, Site, Price…) is expanded by calling it. Components with hooks (Arch,
	// Phone) are NEVER called here: planCues runs inside the engine's render and their hooks would join its own.
	if (typeof node.type === 'function' && !HOOKED.has(node.type) && !LEAVES.has(node.type)) return walk((node.type as (q: unknown) => React.ReactNode)(p), out);
	walk(p.children, out);
};

/** every placed sound of the film, in seconds. `draw(i, f)` = what scene i draws at frame f (back + front). */
export const planCues = (spans: [number, number][], draw: (i: number, f: number) => React.ReactNode, sound: SoundBook, cues: Ev[] = []): Cue[] => {
	const seen = new Set<string>();
	const events: Ev[] = [...cues];
	spans.forEach(([f0, f1], i) => {
		for (let f = f0; f < f1; f++) {
			const found: Ev[] = [];
			walk(draw(i, f), found);
			for (const e of found) {
				// only what starts inside its own scene (a card already standing when the scene opens is silent)
				if (e.at <= f0 + POP_HIT || e.at >= f1) continue;
				const key = `${e.role}@${e.at}`;
				if (!seen.has(key)) seen.add(key), events.push(e);
			}
		}
	});
	events.sort((a, b) => a.at - b.at);
	const last: Record<string, number> = {};
	const rot: Record<string, number> = {};
	const out: Cue[] = [];
	for (const e of events) {
		const book = sound[e.role];
		if (!book) continue;
		if (last[e.role] !== undefined && e.at - last[e.role] < MIN_GAP * FPS) continue;
		last[e.role] = e.at;
		const list = Array.isArray(book) ? book : [book];
		const sfx = list[(rot[e.role] = ((rot[e.role] ?? -1) + 1)) % list.length];
		out.push({sfx, hit: e.at / FPS, gain: sfx.gain * SFX_LEVEL * ((e as Ev & {gain?: number}).gain ?? 1), role: e.role});
	}
	return out;
};
