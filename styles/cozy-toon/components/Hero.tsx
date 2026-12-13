// The hero rig (style.md §6): a ball head with swappable face parts, stick arms, tube legs.
// Poses are joint points; a view (sit-side, stand-front) is a set of joints.
import React from 'react';
import {C} from './palette';

export type Eyes = 'open' | 'half' | 'wide' | 'happy' | 'squint' | 'shut';
export type Brows = 'none' | 'worried' | 'flat' | 'angry';
export type Mouth = 'smile' | 'flat' | 'frown' | 'shock' | 'puff' | 'grin';
export type FaceState = {eyes: Eyes; brows: Brows; mouth: Mouth; bags?: boolean; sweat?: number; blush?: boolean};
type P = [number, number];

const pts = (a: P[]) => a.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');

/** an outlined tube: ink stroke, then the fill stroke on the same path */
export const Tube: React.FC<{d: string; w: number; fill: string; o?: number}> = ({d, w, fill, o = 6}) => (
	<g fill="none" strokeLinecap="round" strokeLinejoin="round">
		<path d={d} stroke={C.ink} strokeWidth={w + o * 2} />
		<path d={d} stroke={fill} strokeWidth={w} />
	</g>
);

/** a stick arm: one black round stroke */
const Stick: React.FC<{d: string; w: number}> = ({d, w}) => (
	<path d={d} fill="none" stroke={C.ink} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

/** mitten hand: an outlined rounded blob, `a` = angle the fingers point (deg) */
export const Hand: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
	<g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
		<path d="M-14 -16 C 8 -22 26 -12 26 2 C 26 16 8 22 -12 18 C -24 14 -26 -10 -14 -16 Z" fill={C.skin} stroke={C.ink} strokeWidth={4 / s} />
		<path d="M-4 -18 C 4 -30 16 -26 12 -14" fill={C.skin} stroke={C.ink} strokeWidth={4 / s} strokeLinecap="round" />
	</g>
);

const Eye: React.FC<{id: string; x: number; y: number; r: number; kind: Eyes; look: P}> = ({id, x, y, r, kind, look}) => {
	const rx = r * 0.2;
	const ry = r * (kind === 'wide' ? 0.27 : 0.23);
	const sw = r * 0.022;
	if (kind === 'happy' || kind === 'shut') {
		const d = kind === 'happy' ? `M${x - rx} ${y + ry * 0.2} Q${x} ${y - ry * 0.9} ${x + rx} ${y + ry * 0.2}` : `M${x - rx} ${y} Q${x} ${y + ry * 0.5} ${x + rx} ${y}`;
		return <path d={d} fill="none" stroke={C.ink} strokeWidth={sw * 1.4} strokeLinecap="round" />;
	}
	const lid = kind === 'half' ? 0.48 : kind === 'squint' ? 0.4 : 0;
	const low = kind === 'squint' ? 0.25 : 0;
	const pr = r * (kind === 'wide' ? 0.075 : 0.095);
	const px = x + look[0] * rx * 0.55;
	const py = y + look[1] * ry * 0.5 + (lid ? ry * 0.25 : 0);
	return (
		<g>
			<clipPath id={id}>
				<ellipse cx={x} cy={y} rx={rx} ry={ry} />
			</clipPath>
			<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff" />
			<g clipPath={`url(#${id})`}>
				<circle cx={px} cy={py} r={pr} fill={C.ink} />
				<circle cx={px - pr * 0.35} cy={py - pr * 0.4} r={pr * 0.28} fill="#fff" />
				{lid > 0 && <rect x={x - rx - 2} y={y - ry - 2} width={rx * 2 + 4} height={ry * 2 * lid + 2} fill={C.skin} />}
				{lid > 0 && <line x1={x - rx} x2={x + rx} y1={y - ry + ry * 2 * lid} y2={y - ry + ry * 2 * lid} stroke={C.ink} strokeWidth={sw * 1.3} />}
				{low > 0 && <rect x={x - rx - 2} y={y + ry - ry * 2 * low} width={rx * 2 + 4} height={ry * 2} fill={C.skin} />}
				{low > 0 && <line x1={x - rx} x2={x + rx} y1={y + ry - ry * 2 * low} y2={y + ry - ry * 2 * low} stroke={C.ink} strokeWidth={sw} />}
			</g>
			<ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={C.ink} strokeWidth={sw} />
		</g>
	);
};

const Brow: React.FC<{x: number; y: number; r: number; kind: Brows; side: -1 | 1}> = ({x, y, r, kind, side}) => {
	if (kind === 'none') return null;
	const w = r * 0.17;
	// inner end = the end towards the face centre (side * -1)
	const tilt = kind === 'worried' ? -r * 0.06 : kind === 'angry' ? r * 0.06 : 0;
	const xi = x - side * w;
	const xo = x + side * w;
	const d = `M${xo} ${y} Q${x} ${y - r * 0.03 + (kind === 'angry' ? r * 0.02 : 0)} ${xi} ${y + tilt}`;
	return <path d={d} fill="none" stroke={C.ink} strokeWidth={r * 0.045} strokeLinecap="round" />;
};

const MouthShape: React.FC<{x: number; y: number; r: number; kind: Mouth}> = ({x, y, r, kind}) => {
	const sw = r * 0.03;
	const w = r * 0.16;
	switch (kind) {
		case 'smile':
			return <path d={`M${x - w} ${y} Q${x} ${y + r * 0.08} ${x + w} ${y - r * 0.02}`} fill="none" stroke={C.ink} strokeWidth={sw} strokeLinecap="round" />;
		case 'grin':
			return <path d={`M${x - w * 1.2} ${y - r * 0.02} Q${x} ${y + r * 0.12} ${x + w * 1.2} ${y - r * 0.04} Q${x} ${y + r * 0.03} ${x - w * 1.2} ${y - r * 0.02} Z`} fill={C.mouth} stroke={C.ink} strokeWidth={sw} strokeLinejoin="round" />;
		case 'flat':
			return <path d={`M${x - w * 0.7} ${y + r * 0.01} Q${x} ${y - r * 0.015} ${x + w * 0.7} ${y + r * 0.015}`} fill="none" stroke={C.ink} strokeWidth={sw} strokeLinecap="round" />;
		case 'frown':
			return <path d={`M${x - w * 0.8} ${y + r * 0.04} Q${x} ${y - r * 0.04} ${x + w * 0.8} ${y + r * 0.04}`} fill="none" stroke={C.ink} strokeWidth={sw} strokeLinecap="round" />;
		case 'shock':
			return (
				<g>
					<ellipse cx={x} cy={y + r * 0.03} rx={w * 0.85} ry={r * 0.11} fill={C.mouth} stroke={C.ink} strokeWidth={sw} />
					<ellipse cx={x} cy={y + r * 0.1} rx={w * 0.5} ry={r * 0.035} fill={C.tongue} />
				</g>
			);
		case 'puff':
			return <circle cx={x} cy={y} r={r * 0.03} fill="none" stroke={C.ink} strokeWidth={sw} />;
	}
};

/** sweat drop: teardrop with a shine, `k` = 0..1 size */
export const Drop: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
		<path d="M0 -30 C 10 -14 18 0 18 10 C 18 22 9 30 0 30 C -9 30 -18 22 -18 10 C -18 0 -10 -14 0 -30 Z" fill={C.sweat} stroke="#2C6E93" strokeWidth={3} />
		<ellipse cx={-6} cy={10} rx={4} ry={8} fill="#fff" opacity={0.85} />
	</g>
);

/** the ball head with its face; `look` = where the eyes point (-1..1); `turn` shifts the face sideways (3/4 view) */
export const Head: React.FC<{id: string; x: number; y: number; r: number; face: FaceState; look?: P; turn?: number; squash?: number}> = ({
	id, x, y, r, face, look = [0, 0], turn = 0, squash = 0,
}) => {
	const fx = x + turn * r * 0.22;
	const ey = y - r * 0.02;
	const gap = r * 0.23;
	return (
		<g transform={`translate(${x} ${y + r}) scale(${1 + squash} ${1 - squash}) translate(${-x} ${-y - r})`}>
			<defs>
				<radialGradient id={`${id}-sk`} cx="0.38" cy="0.32" r="0.75">
					<stop offset="0" stopColor="#F6C899" />
					<stop offset="0.7" stopColor={C.skin} />
					<stop offset="1" stopColor={C.skinShade} />
				</radialGradient>
			</defs>
			<circle cx={x} cy={y} r={r} fill={`url(#${id}-sk)`} stroke={C.ink} strokeWidth={r * 0.035} />
			{face.blush && (
				<g fill="#F08C7A" opacity={0.35}>
					<ellipse cx={fx - gap * 1.6} cy={ey + r * 0.34} rx={r * 0.09} ry={r * 0.05} />
					<ellipse cx={fx + gap * 1.6} cy={ey + r * 0.34} rx={r * 0.09} ry={r * 0.05} />
				</g>
			)}
			{face.bags && (
				<g fill="none" stroke={C.bags} strokeWidth={r * 0.03} strokeLinecap="round" opacity={0.8}>
					<path d={`M${fx - gap - r * 0.12} ${ey + r * 0.27} Q${fx - gap} ${ey + r * 0.36} ${fx - gap + r * 0.12} ${ey + r * 0.27}`} />
					<path d={`M${fx + gap - r * 0.12} ${ey + r * 0.27} Q${fx + gap} ${ey + r * 0.36} ${fx + gap + r * 0.12} ${ey + r * 0.27}`} />
				</g>
			)}
			<Eye id={`${id}-l`} x={fx - gap} y={ey} r={r} kind={face.eyes} look={look} />
			<Eye id={`${id}-r`} x={fx + gap} y={ey} r={r} kind={face.eyes} look={look} />
			<Brow x={fx - gap} y={ey - r * 0.33} r={r} kind={face.brows} side={-1} />
			<Brow x={fx + gap} y={ey - r * 0.33} r={r} kind={face.brows} side={1} />
			<MouthShape x={fx + look[0] * r * 0.04} y={y + r * 0.5} r={r} kind={face.mouth} />
			{(face.sweat ?? 0) > 0 && <Drop x={x + r * 0.62} y={y - r * 0.38 + (face.sweat ?? 0) * r * 0.12} s={r / 300} a={-12} />}
		</g>
	);
};

/** Jacket torso: open jacket over a tee, hood rim at the neck. Points: shoulders l/r, hem l/r. */
/** What the person wears (style.md §6: cast per video). `kind` picks the torso drawing. */
export type Outfit = {kind: 'jacket' | 'coat' | 'scrubs'; body: string; inner: string; pants: string; shoe?: string};
export const OUTFITS: Record<string, Outfit> = {
	jacket: {kind: 'jacket', body: C.jacket, inner: C.tee, pants: C.pants},
	doctor: {kind: 'coat', body: '#F6F4EF', inner: '#2F9C95', pants: '#2F3A48'},
	scrubs: {kind: 'scrubs', body: '#5BA77A', inner: '#4A8F66', pants: '#5BA77A'},
};

const Torso: React.FC<{sl: P; sr: P; hl: P; hr: P; open?: number; outfit?: Outfit}> = ({sl, sr, hl, hr, open = 0.3, outfit = OUTFITS.jacket}) => {
	const mid = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
	const tl = mid(sl, sr, 0.5 - open / 2);
	const tr = mid(sl, sr, 0.5 + open / 2);
	const bl = mid(hl, hr, 0.5 - open / 2.4);
	const br = mid(hl, hr, 0.5 + open / 2.4);
	const body = `M${sl[0] + 40} ${sl[1] - 22} Q${(sl[0] + sr[0]) / 2} ${sl[1] - 40} ${sr[0] - 40} ${sr[1] - 22} Q${sr[0] + 18} ${sr[1] - 14} ${sr[0] + 22} ${sr[1] + 60} C${sr[0] + 26} ${sr[1] + 160} ${hr[0] + 10} ${hr[1] - 100} ${hr[0]} ${hr[1]} Q${(hl[0] + hr[0]) / 2} ${hl[1] + 14} ${hl[0]} ${hl[1]} C${hl[0] - 10} ${hl[1] - 100} ${sl[0] - 26} ${sl[1] + 160} ${sl[0] - 22} ${sl[1] + 60} Q${sl[0] - 18} ${sl[1] - 14} ${sl[0] + 40} ${sl[1] - 22} Z`;
	const cx = (sl[0] + sr[0]) / 2;
	if (outfit.kind === 'coat') {
		const v = mid(mid(sl, sr, 0.5), mid(hl, hr, 0.5), 0.42);
		return (
			<g>
				<path d={body} fill={outfit.body} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
				<path d={`M${tl[0] + 6} ${tl[1] - 4} L${v[0]} ${v[1]} L${tr[0] - 6} ${tr[1] - 4} Z`} fill={outfit.inner} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
				<path d={`M${tl[0] - 14} ${tl[1] - 8} L${v[0] - 8} ${v[1] + 18} L${bl[0] - 6} ${bl[1] + 6} M${tr[0] + 14} ${tr[1] - 8} L${v[0] + 8} ${v[1] + 18}`} fill="none" stroke="#B9B4AA" strokeWidth={4} strokeLinejoin="round" />
				<path d={`M${v[0] + 8} ${v[1] + 18} L${br[0] + 6} ${br[1] + 6}`} fill="none" stroke={C.ink} strokeWidth={4} />
				<rect x={sr[0] - 96} y={v[1] - 40} width={56} height={44} rx={4} fill="none" stroke="#B9B4AA" strokeWidth={4} />
				<rect x={sr[0] - 84} y={v[1] - 64} width={8} height={34} rx={3} fill="#3D8EE6" stroke={C.ink} strokeWidth={2} />
				{[0.62, 0.8].map((k) => <circle key={k} cx={v[0] + 22} cy={v[1] + (hl[1] - v[1]) * (k - 0.42) * 1.6} r={7} fill="#D8D3C8" stroke={C.ink} strokeWidth={2} />)}
			</g>
		);
	}
	if (outfit.kind === 'scrubs') {
		const v = mid(mid(sl, sr, 0.5), mid(hl, hr, 0.5), 0.26);
		return (
			<g>
				<path d={body} fill={outfit.body} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
				<path d={`M${cx - 52} ${tl[1] - 6} L${v[0]} ${v[1]} L${cx + 52} ${tl[1] - 6}`} fill={C.skin} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
				<rect x={sl[0] + 30} y={v[1] + 10} width={58} height={48} rx={6} fill="none" stroke={outfit.inner} strokeWidth={5} />
				<path d={`M${hl[0] + 6} ${hl[1] - 26} Q${(hl[0] + hr[0]) / 2} ${hl[1] - 14} ${hr[0] - 6} ${hr[1] - 26}`} fill="none" stroke={outfit.inner} strokeWidth={5} />
			</g>
		);
	}
	return (
		<g>
			<path d={body} fill={outfit.body} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
			<path d={`M${tl[0]} ${tl[1]} L${tr[0]} ${tr[1]} L${br[0]} ${br[1]} L${bl[0]} ${bl[1]} Z`} fill={outfit.inner} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
			{/* zipper lines and a seam */}
			<g stroke="#5E5852" strokeWidth={3} fill="none" strokeDasharray="6 7">
				<path d={pts([tl, bl])} />
				<path d={pts([tr, br])} />
			</g>
			{/* hood rim behind the neck */}
			<path d={`M${tl[0] - 26} ${tl[1] + 6} Q${(tl[0] + tr[0]) / 2} ${tl[1] + 50} ${tr[0] + 26} ${tr[1] + 6}`} fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
			<path d={`M${hl[0] + 6} ${hl[1] - 26} Q${(hl[0] + hr[0]) / 2} ${hl[1] - 14} ${hr[0] - 6} ${hr[1] - 26}`} fill="none" stroke="#2A2622" strokeWidth={4} />
		</g>
	);
};

const Shoe: React.FC<{x: number; y: number; s: number; flip?: boolean; a?: number; c?: string}> = ({x, y, s, flip, a = 0, c = C.shoe}) => (
	<g transform={`translate(${x} ${y}) rotate(${a}) scale(${flip ? -s : s} ${s})`}>
		<path d="M-34 -14 C -30 -30 6 -32 18 -22 C 30 -16 44 -10 44 2 C 44 12 34 14 0 14 C -26 14 -38 10 -38 0 Z" fill={c} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
		<path d="M-38 4 L44 4" stroke="#9A958D" strokeWidth={5} />
		<path d="M-8 -26 L8 -14 M2 -28 L16 -18" stroke={C.ink} strokeWidth={3} />
	</g>
);

/** a phone (dark, rounded), optional screen glow */
export const Phone: React.FC<{x: number; y: number; a: number; s: number; glow?: number}> = ({x, y, a, s, glow = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
		{glow > 0 && <ellipse cx={60} cy={-90} rx={150} ry={150} fill="#CFEAFF" opacity={0.35 * glow} filter="url(#ct-soft)" />}
		<rect x={-44} y={-82} width={88} height={164} rx={16} fill="#2E3440" stroke={C.ink} strokeWidth={5} />
		<rect x={-36} y={-72} width={72} height={144} rx={10} fill="#353C4A" />
		<rect x={-34} y={-70} width={34} height={44} rx={10} fill="#262B35" stroke="#151820" strokeWidth={2} />
		<circle cx={-24} cy={-58} r={7} fill="#11141A" />
		<circle cx={-10} cy={-40} r={7} fill="#11141A" />
	</g>
);

export type SitPose = {breath: number; face: FaceState; look: P; squash?: number; shake?: number; glow?: number};

/** Side view, sitting back on the sofa with the phone (reference 0–10 s). */
export const HeroSit: React.FC<SitPose> = ({breath, face, look, squash = 0, shake = 0, glow = 0}) => {
	const b = breath * 6;
	const hand: P = [440 + shake, 1225 + shake * 0.5];
	return (
		<g>
			{/* legs: far then near */}
			<Tube d={pts([[620, 1430], [310, 1420], [130, 1760]])} w={100} fill={C.pants} />
			<Shoe x={104} y={1800} s={1.25} flip a={-10} />
			<Tube d={pts([[680, 1470], [370, 1475], [230, 1820]])} w={108} fill={C.pants} />
			<path d="M440 1440 h70 v56 h-70 Z" fill="none" stroke="#4A443E" strokeWidth={4} />
			<Shoe x={206} y={1858} s={1.3} flip a={-6} />
			{/* far arm (behind the torso) */}
			<Stick d={pts([[605, 1180 + b], [520, 1390], hand])} w={15} />
			<Torso sl={[585, 1140 + b]} sr={[815, 1155 + b]} hl={[605, 1480]} hr={[815, 1465]} open={0.28} />
			<Head id="hs" x={640} y={905 + b * 0.8} r={215} face={face} look={look} turn={-0.55} squash={squash} />
			{/* the phone and hands in front */}
			<Phone x={hand[0] - 30} y={hand[1] - 60} a={-14} s={1.05} glow={glow} />
			<Hand x={hand[0] - 70} y={hand[1] - 4} s={1.3} a={-60} />
			<Stick d={pts([[795, 1190 + b], [700, 1400], [hand[0] + 34, hand[1] + 6]])} w={15} />
			<Hand x={hand[0] + 24} y={hand[1] + 4} s={1.3} a={200} />
		</g>
	);
};

export type StandPose = {breath: number; face: FaceState; look: P; squash?: number};

/** Front view, standing, hands on hips (reference 18.4–20 s). */
export const HeroStand: React.FC<StandPose> = ({breath, face, look, squash = 0}) => {
	const b = breath * 5;
	return (
		<g>
			<Tube d={pts([[492, 1120], [478, 1420], [470, 1700]])} w={118} fill={C.pants} />
			<Tube d={pts([[596, 1120], [606, 1420], [612, 1700]])} w={118} fill={C.pants} />
			<path d="M420 1360 h52 v70 h-52 Z M660 1360 h52 v70 h-52 Z" fill="none" stroke="#4A443E" strokeWidth={4} />
			<Shoe x={452} y={1736} s={1.35} flip />
			<Shoe x={630} y={1736} s={1.35} />
			<Torso sl={[400, 800 + b]} sr={[680, 800 + b]} hl={[420, 1140]} hr={[660, 1140]} open={0.34} />
			<Stick d={pts([[412, 825 + b], [300, 975], [418, 1085]])} w={16} />
			<Stick d={pts([[668, 825 + b], [780, 975], [662, 1085]])} w={16} />
			<Hand x={425} y={1090} s={1.3} a={20} />
			<Hand x={655} y={1090} s={1.3} a={160} />
			<Head id="hf" x={540} y={600 + b * 0.8} r={180} face={face} look={look} squash={squash} />
		</g>
	);
};


// ---------------------------------------------------------------------------------------------------------
// Person: a standing figure in front view at any place and size, arms placed by their hands (two-bone IK).
// Local coordinates: origin = between the feet on the floor, 1 unit = 1 px at s = 1 (head Ø 360 px).

const SH_L: P = [-128, -911];
const SH_R: P = [128, -911];
const ARM1 = 180;
const ARM2 = 172;

/** elbow of a two-bone arm from shoulder S to hand H, bent away from the body (or towards it with `inward`) */
const elbowOf = (S: P, H: P, side: -1 | 1, inward = false): P => {
	const dx = H[0] - S[0], dy = H[1] - S[1];
	const d = Math.max(1, Math.min(ARM1 + ARM2 - 1, Math.hypot(dx, dy)));
	const a = (ARM1 * ARM1 - ARM2 * ARM2 + d * d) / (2 * d);
	const h = Math.sqrt(Math.max(0, ARM1 * ARM1 - a * a));
	const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy);
	const m: P = [S[0] + ux * a, S[1] + uy * a];
	const e1: P = [m[0] - uy * h, m[1] + ux * h];
	const e2: P = [m[0] + uy * h, m[1] - ux * h];
	const out = side * e1[0] > side * e2[0] ? e1 : e2;
	return inward ? (out === e1 ? e2 : e1) : out;
};

/** named hand places (local); the storyboard's poses */
export const POSE: Record<string, [P, P]> = {
	hips: [[-122, -651], [122, -651]],
	down: [[-160, -560], [160, -560]],
	chin: [[-160, -560], [70, -925]],
	point: [[-160, -560], [380, -930]],
	give: [[-160, -560], [300, -700]],
	thumb: [[-160, -560], [270, -990]],
	phone: [[-40, -750], [50, -750]],
	shrug: [[-300, -900], [300, -900]],
	/** the hand raised in front of the chest, towards the viewer */
	us: [[-160, -560], [205, -965]],
};
/** fixed elbows for hands held close to the body (two-bone IK folds those into sharp spikes) */
const ELBOWS: Record<string, [P | null, P | null]> = {
	chin: [null, [190, -760]],
	phone: [[-175, -760], [175, -760]],
};

export type PersonProps = {
	id: string;
	x: number; y: number; s?: number;
	outfit?: Outfit;
	face: FaceState; look?: P; turn?: number; squash?: number;
	pose?: keyof typeof POSE | [P, P];
	breath?: number;
	/** something held in the right hand (drawn at the hand, local px) */
	hold?: React.ReactNode;
	thumb?: boolean;
	/** elbow overrides [left, right] (local px) */
	elbows?: [P | null, P | null];
};

export const Person: React.FC<PersonProps> = ({id, x, y, s = 1, outfit = OUTFITS.jacket, face, look = [0, 0], turn = 0, squash = 0, pose = 'down', breath = 0, hold, thumb, elbows}) => {
	const b = breath * 5;
	const [hl, hr] = typeof pose === 'string' ? POSE[pose] : pose;
	const sl: P = [SH_L[0], SH_L[1] + b];
	const sr: P = [SH_R[0], SH_R[1] + b];
	const [eL, eR] = elbows ?? (typeof pose === 'string' ? ELBOWS[pose] ?? [null, null] : [null, null]);
	const el = eL ?? elbowOf(sl, hl, -1);
	const er = eR ?? elbowOf(sr, hr, 1, pose === 'give');
	const ang = (e: P, h: P) => (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI;
	const coat = outfit.kind === 'coat';
	const hem = coat ? -470 : -596;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<Tube d={pts([[-48, -616], [-62, -316], [-70, -36]])} w={118} fill={outfit.pants} />
			<Tube d={pts([[56, -616], [66, -316], [72, -36]])} w={118} fill={outfit.pants} />
			<Shoe x={-88} y={0} s={1.35} flip c={outfit.shoe} />
			<Shoe x={90} y={0} s={1.35} c={outfit.shoe} />
			<Torso sl={[-140, -936 + b]} sr={[140, -936 + b]} hl={[-120 - (coat ? 14 : 0), hem]} hr={[120 + (coat ? 14 : 0), hem]} open={0.34} outfit={outfit} />
			<Stick d={pts([[sl[0] + 12, sl[1] + 25], el, hl])} w={16} />
			<Stick d={pts([[sr[0] - 12, sr[1] + 25], er, hr])} w={16} />
			<Hand x={hl[0]} y={hl[1]} s={1.3} a={ang(el, hl)} />
			{thumb ? (
				<g transform={`translate(${hr[0]} ${hr[1]}) scale(1.3)`}>
					<path d="M-16 -4 h30 a8 8 0 0 1 0 16 h-2 a7 7 0 0 1 0 14 h-26 a6 6 0 0 1 -6 -6 v-18 a6 6 0 0 1 4 -6 Z" fill={C.skin} stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" />
					<path d="M-12 -4 C -14 -18 -10 -34 0 -34 C 8 -34 8 -20 4 -4" fill={C.skin} stroke={C.ink} strokeWidth={3.5} strokeLinejoin="round" />
				</g>
			) : (
				<Hand x={hr[0]} y={hr[1]} s={1.3} a={ang(er, hr)} />
			)}
			{hold && <g transform={`translate(${hr[0]} ${hr[1]})`}>{hold}</g>}
			<Head id={id} x={0} y={-1136 + b * 0.8} r={180} face={face} look={look} turn={turn} squash={squash} />
		</g>
	);
};
