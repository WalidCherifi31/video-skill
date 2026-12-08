// Scene specs → scene data (style.md §15; DECISIONS.md: the scene specs are the contract).
// Reads the "## Scene specs" code block of <video>/storyboard.md and <video>/timing/captions.json,
// writes <video>/scenes.gen.json. film.ts loads it with `fromSpecs` (components/specs.ts), so the
// film always matches the approved specs. Words are matched in reading order from the scene's
// first word, so a word the spec leaves out (the 2nd word of a spoken number) is simply skipped.
// Usage: node styles/kinetic-editorial/tools/specs.mjs <videoDir>
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: specs.mjs <videoDir>'); process.exit(1); }
const md = fs.readFileSync(path.join(dir, 'storyboard.md'), 'utf8');
const W = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const part = md.split(/^## Scene specs.*$/m)[1];
if (!part) throw new Error('storyboard.md has no "## Scene specs" section');
const block = part.split('```')[1].trim();
const disp = (s) => s.replace(/[.…،,]+$/, '');
const fail = (ln, msg) => { throw new Error(`${msg}\n  in line: ${ln}`); };
const findWord = (txt, from, ln) => { for (let i = from; i < W.length; i++) if (disp(W[i].text) === txt) return i; fail(ln, `word «${txt}» not found after word ${from}`); };
const splitToks = (s) => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ' ' && d === 0) { if (cur) out.push(cur); cur = ''; } else cur += ch; } if (cur) out.push(cur); return out; };
const r3 = (x) => +x.toFixed(3);
const parseTok = (raw, ptr, ln) => {
	const m = raw.match(/^([^(]+)(?:\((.*)\))?$/) || fail(ln, `bad token "${raw}"`);
	const i = findWord(m[1], ptr.p, ln); ptr.p = i + 1;
	const t = {i};
	for (const a of (m[2] ?? '').replace(', ends on', ' ends on').split(', ').filter(Boolean)) {
		let mm;
		if (a === 'heavy' || a === 'wide' || a === 'serif' || a === 'title' || a === 'script' || a === 'naskh') { if (a !== 'serif') t.role = a; }
		else if (a === 'box') t.box = true;
		else if (a === 'glitch') t.glitch = true;
		else if ((mm = a.match(/^k ([\d.]+)$/))) t.k = +mm[1];
		else if (/^[a-zA-Z]+$/.test(a)) t.color = a; // a colour name from tokens.ts C (checked by fromSpecs)
		else if ((mm = a.match(/^show (.+)$/))) t.show = mm[1];
		else if ((mm = a.match(/^count (\D*)([\d.]+) ends on «(.+)»$/))) t.count = {to: +mm[2], end: W[findWord(mm[3], i, ln)].t, ...(mm[1] ? {prefix: mm[1]} : {})};
		else if ((mm = a.match(/^strike on «(.+?)»(?: \+([\d.]+) s)?$/))) t.strikeAt = r3(W[findWord(mm[1], i, ln)].t + +(mm[2] ?? 0));
		else if ((mm = a.match(/^strike \+([\d.]+) s$/))) t.strikeAt = r3(W[i].t + +mm[1]);
		else fail(ln, `unknown attribute "${a}"`);
	}
	return t;
};
const scenes = [];
let sc, ptr = {p: 0};
for (const ln of block.split('\n')) {
	if (!ln.trim()) continue;
	let m;
	if ((m = ln.match(/^S(\w+) first (\d+) · (\w+) · (\w+)( \(set\))?(.*)$/))) {
		sc = {id: m[1], first: +m[2], ground: m[3]};
		if (m[5]) sc.transition = m[4];
		if (/· stars/.test(m[6])) sc.stars = true;
		const al = m[6].match(/align (\w+)/); if (al) sc.align = al[1];
		scenes.push(sc); ptr = {p: +m[2]}; continue;
	}
	if (!sc) fail(ln, 'line before the first scene header');
	if ((m = ln.match(/^\s+(title|head|mid|foot): (.*)$/))) { sc[m[1]] = m[2].split(' / ').map((l) => splitToks(l).map((x) => parseTok(x, ptr, ln))); continue; }
	if ((m = ln.match(/^\s+object: (\w+)( \(dotted\))?(?: src=(\S+))?(?: · (.*))?$/))) {
		const T = sc.first === 0 ? 0 : W[sc.first].t;
		sc.object = {name: m[1]}; if (m[2]) sc.object.dotted = true; if (m[3]) sc.object.icon = m[3];
		if (m[4]) { sc.object.at = {}; for (const a of m[4].split(', ')) { const mm = a.match(/^(\w+) = (.+?)(?: ([+-][\d.]+) s)?$/) || fail(ln, `bad action "${a}"`); sc.object.at[mm[1]] = r3(W[findWord(mm[2], sc.first, ln)].t + +(mm[3] ?? 0) - T); } }
		continue;
	}
	fail(ln, 'unrecognised line');
}
const last = W[W.length - 1];
const out = {source: 'storyboard.md ## Scene specs', durationSec: +(last.end + 1.2).toFixed(1), scenes};
fs.writeFileSync(path.join(dir, 'scenes.gen.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`${scenes.length} scenes → ${path.join(dir, 'scenes.gen.json')} (tail ${out.durationSec} s)`);
