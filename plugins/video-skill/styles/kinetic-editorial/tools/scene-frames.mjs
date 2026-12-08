// One still per scene, 0.25 s before the next scene starts (the scene fully built), from
// scenes.gen.json + timing/captions.json. Prints `S01:66 S02:143 …` for tools/render-keyframes.mjs.
// Usage: node styles/kinetic-editorial/tools/scene-frames.mjs <videoDir> [fps=30]
import fs from 'node:fs';
import path from 'node:path';

const [dir, fpsArg] = process.argv.slice(2);
const fps = +(fpsArg ?? 30);
const spec = JSON.parse(fs.readFileSync(path.join(dir, 'scenes.gen.json'), 'utf8'));
const W = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const start = (sc) => (sc.first === 0 ? 0 : W[sc.first].t);
const out = spec.scenes.map((sc, k) => {
	const end = k + 1 < spec.scenes.length ? start(spec.scenes[k + 1]) : spec.durationSec;
	return `S${sc.id}:${Math.round((end - 0.25) * fps)}`;
});
console.log(out.join(' '));
