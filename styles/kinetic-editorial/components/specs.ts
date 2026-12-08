// Loads scenes.gen.json (written by tools/specs.mjs from the storyboard's scene specs):
// colour names become token colours; an Icons8 object's file name becomes its imported src.
import type {KScene} from './KineticFilm';
import {C} from './tokens';

type Spec = {durationSec: number; scenes: (Omit<KScene, 'object'> & {object?: KScene['object'] & {icon?: string}})[]};

export const fromSpecs = (spec: Spec, icons: Record<string, string> = {}): {durationSec: number; scenes: KScene[]} => {
	const colour = (sc: string, name?: string) => {
		if (name === undefined) return undefined;
		const v = (C as Record<string, string>)[name];
		if (!v) throw new Error(`scene ${sc}: unknown colour "${name}" (tokens: ${Object.keys(C).join(', ')})`);
		return v;
	};
	const scenes = spec.scenes.map((s) => {
		const zones = Object.fromEntries(
			(['title', 'head', 'mid', 'foot'] as const).filter((z) => s[z]).map((z) => [z, s[z]!.map((l) => l.map((t) => (t.color === undefined ? t : {...t, color: colour(s.id, t.color)})))]),
		);
		let object = s.object;
		if (object?.icon) {
			const src = icons[object.icon];
			if (!src) throw new Error(`scene ${s.id}: icon "${object.icon}" not passed to fromSpecs`);
			const {icon, ...rest} = object;
			object = {...rest, src};
		}
		return {...s, ...zones, ...(object ? {object} : {})} as KScene;
	});
	return {durationSec: spec.durationSec, scenes};
};
