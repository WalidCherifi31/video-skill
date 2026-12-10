// One still per shot: 0.1 s before the next shot's transition begins (a fly starts 0.3 s before the cut,
// a white fade 0.15 s; style.md §8), so the shot is fully built; the last shot 0.1 s after the last word.
// From scenes.gen.json. Prints `S01:66 S02:279 …` for tools/render-keyframes.mjs.
// Usage: node styles/lowpoly-diorama/tools/scene-frames.mjs <videoDir> [fps=30]
import fs from 'node:fs';
import path from 'node:path';

const LEAD = {fly: 0.3, white: 0.15}; // = DUR.flyOut / DUR.white in components/LowpolyFilm.tsx
const [dir, fpsArg] = process.argv.slice(2);
const fps = +(fpsArg ?? 30);
const spec = JSON.parse(fs.readFileSync(path.join(dir, 'scenes.gen.json'), 'utf8'));
const out = spec.shots.map((s, k) => {
	const next = spec.shots[k + 1];
	const t = next ? next.start - (LEAD[next.in] ?? 0) - 0.1 : spec.words.at(-1).end + 0.1;
	return `S${s.id}:${Math.round(t * fps)}`;
});
console.log(out.join(' '));
