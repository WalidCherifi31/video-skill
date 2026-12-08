// The engine contract (SKILL-PLAN.md): how a style and a video plug into the engine.
// Adding a style or a video never edits this file or Root.tsx:
//   - a style exports `defineStyle({...})` as the default export of `styles/<name>/index.tsx`;
//   - a video exports `defineVideo({...})` as the default export of `videos/<slug>/film.ts`;
//   - `node tools/register.mjs` writes `src/registry.gen.ts`, which Root.tsx reads.
import type React from 'react';

export type Format = 'vertical' | 'horizontal';
export const SIZES: Record<Format, {width: number; height: number}> = {
	vertical: {width: 1080, height: 1920},
	horizontal: {width: 1920, height: 1080},
};

/** Every film carries at least an id and a length; the rest is the style's own film type. */
export type BaseFilm = {id: string; durationSec: number};

export type StyleEntry<F extends BaseFilm = any> = {
	/** must equal the folder name and the `name` in style.md */
	name: string;
	fps: number;
	/** formats the style supports (a video may use fewer) */
	formats: Format[];
	/** renders one film in one format; extra props come from the render command (tests, overrides) */
	Component: React.FC<{film: F; format: Format} & Record<string, unknown>>;
};

export type VideoEntry<F extends BaseFilm = any> = {
	/** style folder name */
	style: string;
	film: F;
	/** formats to register (default: all the style supports) */
	formats?: Format[];
	/** extra compositions of the same film, registered as `<film.id>-<key>` (e.g. a sound-only check) */
	variants?: Record<string, {film: F; format: Format}>;
};

export const defineStyle = <F extends BaseFilm>(s: StyleEntry<F>): StyleEntry<F> => s;
export const defineVideo = <F extends BaseFilm>(v: VideoEntry<F>): VideoEntry<F> => v;
