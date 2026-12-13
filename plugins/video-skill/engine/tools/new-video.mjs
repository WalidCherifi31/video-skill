// Scaffold a video folder (DECISIONS.md: videos/<date>-<slug>/ records the style version used).
// Usage: node tools/new-video.mjs --slug <slug> --style <name> --script <file> --vo <file>
//          --format vertical|horizontal --dir rtl|ltr [--title "…"] [--brand <brand folder>]
// Creates videos/<YYYY-MM-DD>-<slug>/ with Script.md, vo.<ext>, VIDEO.md (inputs, style + version,
// stage log), film.ts (+ any other file) from the style's templates/, and empty timing/ keyframes/ drafts/ final/.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {checkStyle} from './check-style.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = Object.fromEntries(process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map((a) => { const [k, ...v] = a.split(' '); return [k, v.join(' ').replace(/^"|"$/g, '')]; }));
for (const k of ['slug', 'style', 'script', 'vo', 'format', 'dir']) if (!args[k]) { console.error(`missing --${k}`); process.exit(1); }
if (!/^[a-z0-9-]+$/.test(args.slug)) { console.error('slug: lowercase letters, digits and dashes only'); process.exit(1); }
if (!['vertical', 'horizontal'].includes(args.format)) { console.error('format: vertical or horizontal'); process.exit(1); }
if (!['rtl', 'ltr'].includes(args.dir)) { console.error('dir: rtl or ltr'); process.exit(1); }
const styleDir = path.join(root, 'styles', args.style);
const st = checkStyle(styleDir);
if (st.errors.length) { console.error(`style ${args.style} fails the schema:\n  ${st.errors.join('\n  ')}`); process.exit(1); }
if (!st.approved) console.warn(`warning: style ${args.style} is not approved (${st.status})`);
const tpl = path.join(styleDir, 'templates', 'film.ts');
if (!fs.existsSync(tpl)) { console.error(`style ${args.style} has no templates/film.ts`); process.exit(1); }
const date = new Date().toISOString().slice(0, 10);
const slug = `${date}-${args.slug}`;
const dir = path.join(root, 'videos', slug);
if (fs.existsSync(dir)) { console.error(`${dir} already exists`); process.exit(1); }
for (const d of ['timing', 'keyframes', 'drafts', 'final']) fs.mkdirSync(path.join(dir, d), {recursive: true});
fs.copyFileSync(args.script, path.join(dir, 'Script.md'));
const voFile = `vo${path.extname(args.vo).toLowerCase()}`;
fs.copyFileSync(args.vo, path.join(dir, voFile));
const id = args.slug.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
const film = fs.readFileSync(tpl, 'utf8')
	.replaceAll('__TITLE__', args.title || args.slug).replaceAll('__SLUG__', slug).replaceAll('__VO_FILE__', voFile)
	.replaceAll('__ID__', id).replaceAll('__DIR__', args.dir).replaceAll('__FORMAT__', args.format).replaceAll('__BRAND__', args.brand || '<brand>');
fs.writeFileSync(path.join(dir, 'film.ts'), film);
// other starting files of the style (e.g. story-telling's shots.tsx), same placeholders
for (const f of fs.readdirSync(path.dirname(tpl))) {
	if (f === 'film.ts') continue;
	const txt = fs.readFileSync(path.join(path.dirname(tpl), f), 'utf8')
		.replaceAll('__TITLE__', args.title || args.slug).replaceAll('__SLUG__', slug).replaceAll('__ID__', id);
	fs.writeFileSync(path.join(dir, f), txt);
}
fs.writeFileSync(path.join(dir, 'VIDEO.md'), `# ${args.title || args.slug}

| | |
|---|---|
| Style | \`${args.style}\` ${st.version} (${st.approved ? 'approved' : 'NOT approved'}) |
| Format | ${args.format} · ${args.dir} · 30 fps |
| Brand | ${args.brand || 'none'} |
| Inputs | \`Script.md\`, \`${voFile}\` (copied ${date}) |
| Composition | \`${id}-${args.format}\` |

## Stages (each needs the user's approval before the next)
- [ ] timing
- [ ] storyboard + scene specs
- [ ] keyframes
- [ ] motion draft (540p)
- [ ] sound draft (540p)
- [ ] final (1080p, mastered)

## Log
- ${date}: folder created from \`${path.relative(root, tpl)}\`.
`);
console.log(JSON.stringify({dir: path.relative(root, dir), id, composition: `${id}-${args.format}`, style: args.style, version: st.version}));
