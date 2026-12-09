// One still per scene: 0.1 s before the next scene's transition starts (its lead, style.md §8), so the
// scene is fully built and the change has not begun; the last scene 0.1 s after the last word (before
// the end dive). From scenes.gen.json + timing/captions.json. Prints `S01:96 S02:193 …` for
// tools/render-keyframes.mjs.
// Usage: node styles/teal-noir/tools/scene-frames.mjs <videoDir> [fps=30]
import fs from 'node:fs';
import path from 'node:path';

const LEAD = {whip: 0.1, textWhip: 0.1, slide: 0.18, tealWipe: 0.3, mosaic: 0.22, zoom: 0.32, fly: 0.24, scatter: 0.3}; // = TT in components/TealFilm.tsx
const [dir, fpsArg] = process.argv.slice(2);
const fps = +(fpsArg ?? 30);
const spec = JSON.parse(fs.readFileSync(path.join(dir, 'scenes.gen.json'), 'utf8'));
const W = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const out = spec.scenes.map((sc, k) => {
	const next = spec.scenes[k + 1];
	const t = next ? W[next.first].t - (LEAD[next.transition] ?? 0.2) - 0.1 : W[W.length - 1].end + 0.1;
	return `S${sc.id}:${Math.round(t * fps)}`;
});
console.log(out.join(' '));
