// Render keyframe stills for a composition from one bundle.
// Usage: node tools/render-keyframes.mjs <compositionId> <outDir> <name:frame> [name:frame ...]
// Optional env PROPS='{"grid":"dots"}' overrides composition props; GL=angle sets the Chromium GL backend
// (3D styles, e.g. lowpoly-diorama); SCALE=0.5 renders smaller stills.
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {register} from './register.mjs';

const [compId, outDir, ...pairs] = process.argv.slice(2);
if (!compId || !outDir || pairs.length === 0) {
	console.error('usage: render-keyframes.mjs <compositionId> <outDir> <name:frame>...');
	process.exit(1);
}
fs.mkdirSync(outDir, {recursive: true});
register(undefined, true);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const inputProps = process.env.PROPS ? JSON.parse(process.env.PROPS) : {};
const composition = await selectComposition({serveUrl, id: compId, inputProps});
for (const pair of pairs) {
	const [name, frame] = pair.split(':');
	const output = path.join(outDir, `${name}.png`);
	await renderStill({
		serveUrl, composition, inputProps, frame: Number(frame), output, imageFormat: 'png',
		scale: process.env.SCALE ? Number(process.env.SCALE) : 1,
		chromiumOptions: process.env.GL ? {gl: process.env.GL} : {},
	});
	console.log(`${name} @${frame} → ${output}`);
}
