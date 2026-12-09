// Scene specs (scenes.gen.json, written by tools/specs.mjs from storyboard.md) → TScene[] (style.md §15).
// Colour names are resolved against tokens.ts C here, so a typo fails loudly.
import type {TScene} from './TealFilm';
import type {Token} from './Type';
import {C} from './tokens';

type SpecToken = Omit<Token, 'color'> & {color?: string};
type SpecScene = Omit<TScene, 'head'> & {head: SpecToken[][]};
export type TSpec = {durationSec: number; scenes: SpecScene[]};

/** `raw` = the imported scenes.gen.json (JSON imports type too narrowly to cast at the call site) */
export const fromSpecs = (raw: unknown): {durationSec: number; scenes: TScene[]} => {
	const spec = raw as TSpec;
	const colour = (sc: string, name: string) => {
		const v = (C as Record<string, string>)[name];
		if (!v) throw new Error(`scene ${sc}: unknown colour "${name}" (tokens: ${Object.keys(C).join(', ')})`);
		return v;
	};
	const scenes = spec.scenes.map((s) => ({
		...s,
		head: s.head.map((l) => l.map((t) => (t.color === undefined ? t : {...t, color: colour(s.id, t.color)}) as Token)),
	})) as TScene[];
	return {durationSec: spec.durationSec, scenes};
};
