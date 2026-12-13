#!/usr/bin/env node
// Still frames for a cozy-toon video: each shot's start (8 frames after its cut, once a dissolve is over) and
// end (2 frames before the next cut), from shots.tsx and timing/captions.json. Same cut rule as ToonFilm.tsx
// `cutFrames`: 0.17 s before the shot's first word, never before the last word has ended.
// usage: node styles/cozy-toon/tools/shot-frames.mjs videos/<slug>      → "01a:8 01b:154 02a:164 …"
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: shot-frames.mjs videos/<slug>'); process.exit(1); }
const words = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const shots = [...fs.readFileSync(path.join(dir, 'shots.tsx'), 'utf8').matchAll(/id: '([^']+)', word: (\d+)/g)].map((m) => ({id: m[1], word: Number(m[2])}));
if (!shots.length) { console.error('no shots found in shots.tsx'); process.exit(1); }
const FPS = 30, LEAD = 0.17;
const cuts = shots.map((s, i) => {
	if (!i) return 0;
	const w = words[s.word], p = words[s.word - 1];
	return Math.min(Math.round(w.t * FPS) - 1, Math.max(Math.round((p.end ?? p.t) * FPS), Math.round((w.t - LEAD) * FPS)));
});
const lw = words[words.length - 1];
const end = Math.ceil(((lw.end ?? lw.t) + 0.6) * FPS);
console.log(shots.map((s, i) => `${s.id}a:${cuts[i] + 8} ${s.id}b:${(cuts[i + 1] ?? end) - 2}`).join(' '));
