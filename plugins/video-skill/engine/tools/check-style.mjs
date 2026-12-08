// Checks style folders against STYLE-SCHEMA.md. Exit code 1 if any style fails.
// Usage: node tools/check-style.mjs [<name> ...]   (no names = every folder in styles/)
//        node tools/check-style.mjs --json [...]     (machine-readable: [{name, status, approved, errors}])
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SECTIONS = [
	['1', /identity/i], ['2', /format/i], ['3', /colou?r/i], ['4', /typograph/i], ['5', /caption/i],
	['5b', /scene/i], ['6', /object|visual vocabulary/i], ['7', /motion/i], ['8', /transition/i],
	['9', /timing/i], ['10', /camera/i], ['11', /sound/i], ['12', /component/i], ['13', /pitfall/i],
	['14', /open choice/i], ['15', /storyboard/i],
];
const FRONT = ['name', 'version', 'status', 'orientations', 'text_directions', 'source_reference'];

export const checkStyle = (dir) => {
	const name = path.basename(dir);
	const errors = [];
	const md = path.join(dir, 'style.md');
	if (!fs.existsSync(md)) return {name, status: '', approved: false, errors: ['style.md missing']};
	const text = fs.readFileSync(md, 'utf8');
	const fm = text.match(/^---\n([\s\S]*?)\n---/);
	const meta = {};
	if (!fm) errors.push('front matter missing');
	else for (const line of fm[1].split('\n')) { const m = line.match(/^(\w+):\s*(.*)$/); if (m) meta[m[1]] = m[2].trim(); }
	for (const k of FRONT) if (!meta[k]) errors.push(`front matter: "${k}" missing`);
	if (meta.name && meta.name !== name) errors.push(`front matter name "${meta.name}" ≠ folder "${name}"`);
	if (meta.version && !/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(meta.version)) errors.push(`version "${meta.version}" is not semver`);
	if (meta.status && !/^(approved|draft)/i.test(meta.status)) errors.push('status must start with "approved" or "draft"');
	const heads = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
	if (!heads.some((h) => /^changelog/i.test(h))) errors.push('section "## Changelog" missing');
	let last = -1;
	for (const [num, re] of SECTIONS) {
		const idx = heads.findIndex((h) => h.startsWith(`${num}. `) && re.test(h));
		if (idx < 0) errors.push(`section "## ${num}. …" (${re.source.replace(/\\b|\/i/g, '')}) missing`);
		else { if (idx < last) errors.push(`section ${num} out of order`); last = idx; }
	}
	const entry = path.join(dir, 'index.tsx');
	if (!fs.existsSync(entry)) errors.push('index.tsx missing');
	else {
		const src = fs.readFileSync(entry, 'utf8');
		if (!/export default defineStyle/.test(src)) errors.push('index.tsx: no `export default defineStyle(...)`');
		const n = src.match(/name:\s*'([^']+)'/);
		if (!n || n[1] !== name) errors.push(`index.tsx name ≠ folder "${name}"`);
	}
	return {name, version: meta.version, status: meta.status ?? '', approved: /^approved/i.test(meta.status ?? ''), errors};
};

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
	const args = process.argv.slice(2);
	const json = args.includes('--json');
	const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'styles');
	const names = args.filter((a) => !a.startsWith('--'));
	const list = (names.length ? names : fs.readdirSync(root).filter((n) => fs.statSync(path.join(root, n)).isDirectory())).sort();
	const results = list.map((n) => checkStyle(path.join(root, n)));
	if (json) console.log(JSON.stringify(results, null, 2));
	else for (const r of results) {
		console.log(`${r.errors.length ? '✗' : '✓'} ${r.name} ${r.version ?? ''} (${r.approved ? 'approved' : 'draft'})`);
		for (const e of r.errors) console.log(`    - ${e}`);
	}
	process.exit(results.some((r) => r.errors.length) ? 1 : 0);
}
