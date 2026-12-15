// Builds plugins/video-skill/ from this workspace (SKILL-PLAN.md). The plugin folder is a build
// output: never edit it by hand; change the sources and run this again.
//   skill/make-video/      → skills/make-video/
//   skill/plugin.json      → .claude-plugin/plugin.json (bump "version" for every release)
//   src/ tools/ configs    → engine/
//   styles/<approved>/     → styles/   (style.md status "approved…" AND tools/check-style.mjs passes;
//                                      references/ left out)
//   example videos         → examples/<name>/ (one approved pilot per style; renders left out; VO as vo.mp3)
//   brands the examples use→ brands/
// Usage: node tools/build-plugin.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkStyle} from './check-style.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'plugins', 'video-skill');
const EXAMPLES = [
	{name: 'dental-kinetic', from: 'videos/2026-12-08-dental-booking-kinetic', vo: 'Voice Over.mp3', brands: ['dental-n']},
	{name: 'clinic-teal', from: 'videos/2026-12-09-clinic-cinematic-site', brands: ['dental-clinic']},
	{name: 'clinic-lowpoly', from: 'videos/2026-12-10-clinic-night-message', brands: ['dental-clinic']},
	{name: 'clinic-story', from: 'videos/2026-12-12-empty-chair', brands: [], skip: ['storyboard.md', 'voice-vs-picture.html', 'voice-vs-picture.png', 'render-keys.sh', 'render-wide.sh']},
	{name: 'clinic-toon', from: 'videos/2026-12-13-one-month-salary', brands: []},
	{name: 'clinic-arch', from: 'videos/2026-12-14-not-in-the-answer', brands: []},
];
const ENGINE = ['src/index.ts', 'src/Root.tsx', 'src/contract.ts', 'src/assets.d.ts', 'package.json', 'package-lock.json', 'remotion.config.ts', 'tsconfig.json', 'STYLE-SCHEMA.md'];
const TOOLS = ['align.py', 'refine_onsets.py', 'captions.py', 'sfx_peaks.py', 'master.py', 'contact-sheet.py', 'timing.sh', 'render-keyframes.mjs', 'register.mjs', 'check-style.mjs', 'new-video.mjs'];

const cp = (from, to, filter = () => true) => fs.cpSync(path.join(root, from), path.join(out, to), {recursive: true, filter: (s) => filter(path.relative(path.join(root, from), s))});
const rel = (p) => path.relative(root, p);

// 1. styles: approved and valid only
const styles = fs.readdirSync(path.join(root, 'styles')).filter((n) => fs.statSync(path.join(root, 'styles', n)).isDirectory()).sort();
const shipped = [];
const skipped = [];
for (const n of styles) {
	const r = checkStyle(path.join(root, 'styles', n));
	if (!r.approved) { skipped.push(`${n} (${r.version}, not approved)`); continue; }
	if (r.errors.length) { console.error(`✗ approved style ${n} fails the schema:\n  ${r.errors.join('\n  ')}`); process.exit(1); }
	shipped.push(`${n} ${r.version}`);
}
if (!shipped.length) { console.error('no approved style to ship'); process.exit(1); }

// 2. fresh output
fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(path.join(out, '.claude-plugin'), {recursive: true});
fs.copyFileSync(path.join(root, 'skill', 'plugin.json'), path.join(out, '.claude-plugin', 'plugin.json'));
cp('skill/make-video', 'skills/make-video');
for (const f of ENGINE) cp(f, path.join('engine', f));
for (const f of TOOLS) cp(path.join('tools', f), path.join('engine', 'tools', f));
for (const s of shipped) { const n = s.split(' ')[0]; cp(`styles/${n}`, `styles/${n}`, (r) => !r.startsWith('references')); }
cp('STYLE-SCHEMA.md', 'STYLE-SCHEMA.md');

// 3. worked examples (renders, generated stills and backups stay out)
for (const EXAMPLE of EXAMPLES) {
	const ex = path.join('examples', EXAMPLE.name);
	cp(EXAMPLE.from, ex, (r) => !/^(drafts|keyframes|final|archive)/.test(r) && !r.endsWith('.mp4') && !r.endsWith('.bak') && !(EXAMPLE.skip ?? []).includes(r));
	const filmPath = path.join(out, ex, 'film.ts');
	if (EXAMPLE.vo) {
		fs.copyFileSync(path.join(root, EXAMPLE.vo), path.join(out, ex, 'vo.mp3'));
		fs.writeFileSync(filmPath, fs.readFileSync(filmPath, 'utf8').replace(`import vo from '../../${EXAMPLE.vo}';`, "import vo from './vo.mp3';"));
	}
	if (!fs.readFileSync(filmPath, 'utf8').includes("import vo from './vo.mp3';")) { console.error(`example ${EXAMPLE.name}: VO import is not ./vo.mp3`); process.exit(1); }
	for (const b of EXAMPLE.brands) cp(`brands/${b}`, `brands/${b}`);
}

// 4. readme
const version = JSON.parse(fs.readFileSync(path.join(out, '.claude-plugin', 'plugin.json'), 'utf8')).version;
fs.writeFileSync(path.join(out, 'README.md'), `# video-skill ${version}

Make short videos in approved Remotion styles from a script and a voice-over: \`/video-skill:make-video\`.

Install (private repo: the Mac needs GitHub access, \`gh auth login\` then \`gh auth setup-git\`):

    /plugin install video-skill --marketplace WalidCherifi31/video-skill

Update (both steps: \`/plugin update\` alone reuses Claude's local copy of the marketplace, which it does not refresh by itself):

    /plugin marketplace update video-skill
    /plugin update video-skill@video-skill

Then restart Claude Code. The next \`/video-skill:make-video\` offers to refresh your video workspace (engine + styles; your videos are not touched). New styles appear only after that refresh.

Built by \`tools/build-plugin.mjs\` from the repo; do not edit here.

- Styles: ${shipped.join(', ')}
- Examples: ${EXAMPLES.map((e) => '`examples/' + e.name + '`').join(', ')} (one approved pilot per style: storyboard with scene specs, film, timing, sound kit)
- Style structure: \`STYLE-SCHEMA.md\`
- Needs on the Mac: Node 20+, ffmpeg, whisper-cli + ggml-large-v3-turbo-q5_0 model, python3; Soundza MCP for sound; Icons8 MCP optional.
`);
let bytes = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, {withFileTypes: true})) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else bytes += fs.statSync(p).size; } };
walk(out);
console.log(`built ${rel(out)} ${version}: styles ${shipped.join(', ')}; skipped ${skipped.join(', ') || 'none'}; ${(bytes / 1e6).toFixed(1)} MB`);
