// Scene specs → scene data (style.md §15; DECISIONS.md: the scene specs are the contract).
// Reads the "## Scene specs" code block of <video>/storyboard.md and <video>/timing/captions.json,
// writes <video>/scenes.gen.json. film.ts loads it with `fromSpecs` (components/specs.ts), so the
// film always matches the approved specs. Words are matched in reading order from the scene's
// first word, so a word the spec leaves out is simply skipped (not placed).
// Usage: node styles/teal-noir/tools/specs.mjs <videoDir>
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('usage: specs.mjs <videoDir>'); process.exit(1); }
const md = fs.readFileSync(path.join(dir, 'storyboard.md'), 'utf8');
const W = JSON.parse(fs.readFileSync(path.join(dir, 'timing', 'captions.json'), 'utf8')).words;
const part = md.split(/^## Scene specs.*$/m)[1];
if (!part) throw new Error('storyboard.md has no "## Scene specs" section');
const block = part.split('```')[1].trim();
const bare = (s) => s.replace(/[.…،,:؟?«»]/g, '');
const fail = (ln, msg) => { throw new Error(`${msg}\n  in line: ${ln}`); };
// `word#2` = the 2nd match from `from` (a word said twice in one scene)
const findWord = (txt, from, ln) => { const [w, n = '1'] = txt.split('#'); let k = +n; for (let i = from; i < W.length; i++) if (bare(W[i].text) === bare(w) && --k === 0) return i; fail(ln, `word «${txt}» not found after word ${from}`); };
const splitToks = (s) => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ' ' && d === 0) { if (cur) out.push(cur); cur = ''; } else cur += ch; } if (cur) out.push(cur); return out; };
const r3 = (x) => +x.toFixed(3);
const TRANS = ['whip', 'slide', 'tealWipe', 'mosaic', 'zoom', 'fly', 'scatter'];
const parseTok = (raw, ptr, ln) => {
	const m = raw.match(/^([^(]+)(?:\((.*)\))?$/) || fail(ln, `bad token "${raw}"`);
	const i = findWord(m[1], ptr.p, ln); ptr.p = i + 1;
	const t = {i, role: 'italic'};
	for (const a of (m[2] ?? '').split(', ').filter(Boolean)) {
		let mm;
		if (a === 'heavy' || a === 'italic' || a === 'light') t.role = a;
		else if (a === 'box') t.box = true;
		else if (a === 'white') t.color = 'text';
		else if ((mm = a.match(/^k ([\d.]+)$/))) t.k = +mm[1];
		else if ((mm = a.match(/^show (.+)$/))) t.show = mm[1];
		else if (/^[a-zA-Z]+$/.test(a)) t.color = a; // a colour name from tokens.ts C (checked by fromSpecs)
		else fail(ln, `unknown attribute "${a}"`);
	}
	return t;
};
const scenes = [];
let sc, ptr = {p: 0};
for (const ln of block.split('\n')) {
	if (!ln.trim()) continue;
	let m;
	if ((m = ln.match(/^S(\w+) first (\d+) · (\w+) · ghost (\S+)(?: · bracket (none|bottom|top))?\s*$/))) {
		if (!TRANS.includes(m[3])) fail(ln, `unknown transition "${m[3]}" (${TRANS.join(', ')})`);
		sc = {id: m[1], first: +m[2], transition: m[3], ghost: findWord(m[4], +m[2], ln), head: []};
		if (m[5]) sc.bracket = m[5];
		scenes.push(sc); ptr = {p: +m[2]}; continue;
	}
	if (!sc) fail(ln, 'line before the first scene header');
	if ((m = ln.match(/^\s+head: (.*)$/))) { sc.head = m[1].split(' / ').map((l) => splitToks(l).map((x) => parseTok(x, ptr, ln))); continue; }
	if ((m = ln.match(/^\s+object: (\w+) · enter (drop|rise|pop|slide)(?: · dy (-?\d+))?(?: · (.*))?$/))) {
		// scene clock (§9): from the scene's first word; the film's first scene from 0
		const T = scenes.length === 1 ? 0 : W[sc.first].t;
		sc.object = {name: m[1], enter: m[2]};
		if (m[3]) sc.object.dy = +m[3];
		if (m[4]) {
			sc.object.at = {};
			for (const a of m[4].split(', ')) {
				const mm = a.match(/^(\w+) = (.+)$/) || fail(ln, `bad action "${a}"`);
				let f;
				if ((f = mm[2].match(/^([\d.]+) s$/))) { sc.object.at[mm[1]] = +f[1]; continue; }
				const g = mm[2].match(/^(\S+?)( end)?(?: ([+-][\d.]+) s)?$/) || fail(ln, `bad action "${a}"`);
				const w = W[findWord(g[1], sc.first, ln)];
				sc.object.at[mm[1]] = r3((g[2] ? w.end : w.t) - T + +(g[3] ?? 0));
			}
		}
		continue;
	}
	if ((m = ln.match(/^\s+sats: (.*)$/))) {
		sc.satellites = m[1].split(/;\s*/).map((x) => {
			const mm = x.match(/^(\w+) (\d+),(\d+)(?: size (\d+))?(?: rot (-?\d+))?$/) || fail(ln, `bad satellite "${x}"`);
			return {name: mm[1], x: +mm[2], y: +mm[3], ...(mm[4] ? {size: +mm[4]} : {}), ...(mm[5] ? {rot: +mm[5]} : {})};
		});
		continue;
	}
	fail(ln, 'unrecognised line');
}
const last = W[W.length - 1];
const out = {source: 'storyboard.md ## Scene specs', durationSec: +(last.end + 1.5).toFixed(1), scenes};
fs.writeFileSync(path.join(dir, 'scenes.gen.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`${scenes.length} scenes → ${path.join(dir, 'scenes.gen.json')} (${out.durationSec} s)`);
