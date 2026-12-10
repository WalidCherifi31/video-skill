// Scene specs → scenes.gen.json (style.md §15; DECISIONS.md: the scene specs are the contract).
// Reads the ```json block under "## Scene specs" in <video>/storyboard.md and <video>/timing/captions.json,
// writes <video>/scenes.gen.json, which film.ts loads with `fromSpecs` (components/specs.tsx).
// Word references anywhere in the block become seconds: "w38" = word 38's onset, "w38.end" = its end,
// "w38+0.45" / "w38-0.1" shift it. Spelling and re-timed onsets (§13) are applied first.
// Usage: node styles/lowpoly-diorama/tools/specs.mjs <videoDir>
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: specs.mjs <videoDir>'); process.exit(1); }
const md = fs.readFileSync(path.join(dir, 'storyboard.md'), 'utf8');
const part = md.split(/^## Scene specs.*$/m)[1];
if (!part) throw new Error('storyboard.md has no "## Scene specs" section');
const m = part.match(/```json\n([\s\S]*?)\n```/);
if (!m) throw new Error('"## Scene specs" has no ```json block');
let spec;
try { spec = JSON.parse(m[1]); } catch (e) { throw new Error(`scene specs: bad JSON: ${e.message}`); }

const raw = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const spell = spec.spell ?? {};
const retime = spec.retime ?? {};
const words = raw.map(({i, text, t, end}) => ({i, text: spell[i] ?? text, t: retime[i] ?? t, end}));

const REF = /^w(\d+)(\.end)?([+-]\d+(?:\.\d+)?)?$/;
const where = [];
const resolve = (v) => {
	if (typeof v === 'string') {
		const r = v.match(REF);
		if (!r) return v;
		const w = words[+r[1]];
		if (!w) throw new Error(`word reference "${v}": there is no word ${r[1]} (0–${words.length - 1}) in ${where.join(' › ')}`);
		const base = r[2] ? w.end : w.t;
		return r[3] ? base + Number(r[3]) : base;
	}
	if (Array.isArray(v)) return v.map((x, k) => { where.push(k); const o = resolve(x); where.pop(); return o; });
	if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => { where.push(k); const o = resolve(x); where.pop(); return [k, o]; }));
	return v;
};

const TRANS = ['fly', 'dissolve', 'split', 'white'];
const SETS = ['street', 'home'];
const shots = spec.shots.map((s, k) => {
	where.push(`shot ${s.id ?? k}`);
	const o = resolve(s);
	if (!o.id) throw new Error(`shot ${k}: no id`);
	if (typeof o.start !== 'number') throw new Error(`shot ${o.id}: start must be a word reference`);
	if (!['night', 'morning'].includes(o.env)) throw new Error(`shot ${o.id}: env night | morning`);
	if (o.in && !TRANS.includes(o.in)) throw new Error(`shot ${o.id}: in = ${TRANS.join(' | ')} (cut / move: leave it out)`);
	if (!o.end && !o.panels && !SETS.includes(o.set)) throw new Error(`shot ${o.id}: set = ${SETS.join(' | ')}`);
	if (!o.end && !o.panels && !o.cam?.length) throw new Error(`shot ${o.id}: no camera keys`);
	where.pop();
	return o;
});
for (let k = 1; k < shots.length; k++) if (shots[k].start <= shots[k - 1].start) throw new Error(`shot ${shots[k].id} starts before ${shots[k - 1].id}`);

const tones = {};
for (const [c, ix] of Object.entries(spec.tones ?? {})) {
	if (!['yellow', 'coral', 'green'].includes(c)) throw new Error(`tones: ${c} is not yellow | coral | green`);
	for (const i of ix) tones[i] = c;
}
where.push('cues');
const cues = resolve(spec.cues ?? []).flatMap(({role, at, gain, n, step}) =>
	Array.from({length: n ?? 1}, (_, k) => ({role, at: at + k * (step ?? 0), ...(gain === undefined ? {} : {gain})})));
where.pop();

// the film ends `tail` s after the last word (§9), or at a fixed `durationSec` (e.g. the VO file length)
const durationSec = spec.durationSec ?? +(words.at(-1).end + (spec.tail ?? 0.5)).toFixed(3);
fs.writeFileSync(path.join(dir, 'scenes.gen.json'), JSON.stringify({durationSec, words, tones, shots, cues}, null, '\t') + '\n');
console.log(`${shots.length} shots, ${cues.length} cues, ${Object.keys(tones).length} coloured words, ${durationSec} s → ${path.join(dir, 'scenes.gen.json')}`);
