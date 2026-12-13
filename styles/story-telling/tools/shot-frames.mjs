#!/usr/bin/env node
// Still frames for a story-telling video: each shot's start (6 frames after its cut, once the flash is gone)
// and end (2 frames before the next cut), from shots.tsx and timing/captions.json. Same cut rule as
// StoryFilm.tsx `cutFrames`: 5 frames before the shot's first word, never before the last word has ended.
// usage: node styles/story-telling/tools/shot-frames.mjs videos/<slug>      → "01a:6 01b:89 02a:97 …"
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: shot-frames.mjs videos/<slug>'); process.exit(1); }
const words = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const shots = [...fs.readFileSync(path.join(dir, 'shots.tsx'), 'utf8').matchAll(/\{id: '([^']+)', word: (\d+)/g)].map((m) => ({id: m[1], word: Number(m[2])}));
if (!shots.length) { console.error('no shots found in shots.tsx'); process.exit(1); }
const FPS = 30, LEAD = 5;
const cuts = shots.map((s, i) => (i === 0 ? 0 : Math.round(Math.max(words[s.word].t - LEAD / FPS, words[s.word - 1].end + 1 / FPS) * FPS)));
const end = Math.ceil((words[words.length - 1].end + 0.4) * FPS);
console.log(shots.map((s, i) => `${s.id}a:${cuts[i] + 6} ${s.id}b:${(cuts[i + 1] ?? end) - 2}`).join(' '));
