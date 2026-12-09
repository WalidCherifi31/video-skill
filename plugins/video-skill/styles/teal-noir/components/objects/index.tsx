// Teal Noir hero objects (style.md §6), drawn in code in a 700 × 700 box: gray / glass / silver
// bodies whose meaningful part is teal and glows; soft shadow down-right on the ground.
// Each object takes `t` (s since its scene started) and `at` (action times, s since scene start).
import React from 'react';
import {interpolate} from 'remotion';
import {C, FACE} from '../tokens';
import {easeOut} from '../Type';
import {ICONS} from './ui';

export type BrandKit = {name: string; Mark: React.FC<{size: number; color: string; ink?: string}>};
export type ObjProps = {t: number; at: Record<string, number>; uid: string; brand?: BrandKit};

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const prog = (t: number, at: number | undefined, dur: number) => (at === undefined ? 1 : easeOut((t - at) / dur));
export const backOut = (p: number) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2));

/** Shared SVG defs: silver frame, teal button, blur filters, halftone dots. */
export const Defs: React.FC<{u: string}> = ({u}) => (
	<defs>
		<linearGradient id={`${u}-silver`} x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#E9EDF0" />
			<stop offset="0.35" stopColor={C.silverLight} />
			<stop offset="0.7" stopColor={C.silverDark} />
			<stop offset="1" stopColor="#B9C0C6" />
		</linearGradient>
		<linearGradient id={`${u}-tealbtn`} x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor={C.tealLit} />
			<stop offset="0.55" stopColor={C.teal} />
			<stop offset="1" stopColor={C.tealDeep} />
		</linearGradient>
		<linearGradient id={`${u}-glass`} x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stopColor="#FFFFFF" stopOpacity="0.18" />
			<stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.06" />
			<stop offset="1" stopColor="#FFFFFF" stopOpacity="0.12" />
		</linearGradient>
		<linearGradient id={`${u}-hero`} x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#24494C" />
			<stop offset="1" stopColor="#0E1719" />
		</linearGradient>
		<linearGradient id={`${u}-photo`} x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor="#A9B0B6" />
			<stop offset="1" stopColor="#5A6168" />
		</linearGradient>
		<pattern id={`${u}-dots`} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
			<circle cx="4.5" cy="4.5" r="2.4" fill="#1E2328" />
		</pattern>
		<filter id={`${u}-blur20`} x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="20" />
		</filter>
		<filter id={`${u}-blur40`} x="-60%" y="-60%" width="220%" height="220%">
			<feGaussianBlur stdDeviation="40" />
		</filter>
		<filter id={`${u}-glow`} x="-40%" y="-40%" width="180%" height="180%">
			<feGaussianBlur stdDeviation="10" result="b" />
			<feMerge>
				<feMergeNode in="b" />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
	</defs>
);

export const Shadow: React.FC<{u: string; cx: number; cy: number; rx: number; ry: number; a?: number}> = ({u, cx, cy, rx, ry, a = 0.55}) => (
	<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#000" opacity={a} filter={`url(#${u}-blur20)`} />
);

/** Arrow cursor, tip at (x, y). */
export const Cursor: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1.6}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z" fill="#FFFFFF" stroke="#15181B" strokeWidth={2.4} strokeLinejoin="round" />
	</g>
);

export const Ripple: React.FC<{x: number; y: number; t: number; at: number; max?: number}> = ({x, y, t, at, max = 130}) => (
	<>
		{[0, 0.14].map((d, k) => {
			const q = (t - at - d) / 0.6;
			if (q <= 0 || q >= 1) return null;
			return <circle key={k} cx={x} cy={y} r={12 + max * easeOut(q)} fill="none" stroke={C.tealLit} strokeWidth={6 * (1 - q)} opacity={1 - q} />;
		})}
	</>
);

/** The clinic site as it shows on a screen (header, cinematic hero, title bars, booking button). */
export const Site: React.FC<{u: string; x: number; y: number; w: number; h: number; p: number; brand?: BrandKit; named?: boolean; scroll?: number}> = ({u, x, y, w, h, p, brand, named, scroll = 0}) => {
	const st = (k: number) => easeOut((p - k * 0.12) / 0.5);
	const Mark = brand?.Mark;
	const heroH = h * 0.42;
	return (
		<g transform={`translate(${x} ${y})`}>
			<g opacity={st(1)} transform={`translate(0 ${(1 - st(1)) * 30 - scroll})`}>
				<rect x={14} y={80} width={w - 28} height={heroH} rx={20} fill={`url(#${u}-hero)`} />
				<ellipse cx={w / 2} cy={80 + heroH * 0.55} rx={w * 0.32} ry={heroH * 0.32} fill={C.teal} opacity={0.45} filter={`url(#${u}-blur20)`} />
				<g transform={`translate(${w / 2 - heroH * 0.26} ${80 + heroH * 0.2}) scale(${(heroH * 0.52) / 100})`}>
					<path d="M30 12 C18 12 10 22 10 36 C10 52 18 60 22 74 C25 86 28 94 34 94 C41 94 41 76 50 76 C59 76 59 94 66 94 C72 94 75 86 78 74 C82 60 90 52 90 36 C90 22 82 12 70 12 C62 12 57 17 50 17 C43 17 38 12 30 12 Z" fill="#E9FBFA" opacity={0.92} />
				</g>
				{/* letterbox bars: the cinematic look */}
				<rect x={14} y={80} width={w - 28} height={14} fill="#000" opacity={0.6} />
				<rect x={14} y={80 + heroH - 14} width={w - 28} height={14} fill="#000" opacity={0.6} />
			</g>
			<g opacity={st(2)} transform={`translate(0 ${(1 - st(2)) * 30 - scroll})`}>
				<rect x={w * 0.22} y={100 + heroH} width={w * 0.64} height={22} rx={11} fill={C.text} />
				<rect x={w * 0.36} y={134 + heroH} width={w * 0.5} height={22} rx={11} fill={C.text} />
				<rect x={w * 0.3} y={174 + heroH} width={w * 0.56} height={11} rx={6} fill="#6E777E" />
				<rect x={w * 0.42} y={194 + heroH} width={w * 0.44} height={11} rx={6} fill="#6E777E" />
			</g>
			<g opacity={st(3)} transform={`translate(0 ${(1 - st(3)) * 30 - scroll})`}>
				<rect x={w * 0.2} y={226 + heroH} width={w * 0.6} height={54} rx={27} fill={C.teal} opacity={0.6} filter={`url(#${u}-blur20)`} />
				<rect x={w * 0.2} y={226 + heroH} width={w * 0.6} height={54} rx={27} fill={`url(#${u}-tealbtn)`} />
				<rect x={w * 0.34} y={247 + heroH} width={w * 0.32} height={12} rx={6} fill={C.onTeal} />
			</g>
			<rect x={0} y={0} width={w} height={74} fill={C.screen} opacity={scroll > 0 ? 1 : 0} />
			<g opacity={st(0)} transform={`translate(0 ${(1 - st(0)) * 20})`}>
				{Mark ? (
					<foreignObject x={w - 64} y={18} width={44} height={44}>
						<Mark size={44} color={C.teal} />
					</foreignObject>
				) : (
					<rect x={w - 64} y={18} width={44} height={44} rx={11} fill={C.teal} />
				)}
				{named && brand ? (
					<text x={w - 76} y={50} textAnchor="end" fontFamily={FACE.ui.family} fontWeight={700} fontSize={24} fill={C.text}>
						{brand.name}
					</text>
				) : (
					<rect x={w - 180} y={32} width={100} height={14} rx={7} fill="#8A9298" />
				)}
				<path d={`M22 30 H50 M22 40 H50 M22 50 H50`} stroke="#8A9298" strokeWidth={4} strokeLinecap="round" />
			</g>
		</g>
	);
};

/** A phone: silver frame, black bezel, screen children clipped to the screen. */
export const Phone: React.FC<{u: string; x: number; y: number; w: number; h: number; rot: number; children?: React.ReactNode; lit?: number}> = ({u, x, y, w, h, rot, children, lit = 0}) => {
	const cx = x + w / 2;
	const cy = y + h / 2;
	const sx = x + 14;
	const sy = y + 14;
	const sw = w - 28;
	const sh = h - 28;
	return (
		<g transform={`rotate(${rot} ${cx} ${cy})`}>
			<clipPath id={`${u}-scr`}>
				<rect x={sx} y={sy} width={sw} height={sh} rx={38} />
			</clipPath>
			<rect x={x - 3} y={y + 110} width={8} height={60} rx={3} fill={C.silverDark} />
			<rect x={x + w - 5} y={y + 140} width={8} height={90} rx={3} fill={C.silverDark} />
			<rect x={x} y={y} width={w} height={h} rx={52} fill={`url(#${u}-silver)`} />
			<rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx={47} fill="#0B0D0F" />
			<rect x={sx} y={sy} width={sw} height={sh} rx={38} fill={C.screen} />
			<g clipPath={`url(#${u}-scr)`}>
				<rect x={sx} y={sy} width={sw} height={sh} fill="#0F1214" opacity={lit} />
				{children}
				<path d={`M${sx} ${sy} L${sx + sw * 0.55} ${sy} L${sx} ${sy + sh * 0.45} Z`} fill="#FFFFFF" opacity={0.05} />
			</g>
			<rect x={cx - 42} y={sy + 12} width={84} height={24} rx={12} fill="#050607" />
			<rect x={x + 1.5} y={y + 1.5} width={w - 3} height={h - 3} rx={51} fill="none" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={2} />
		</g>
	);
};

// ── S01: a phone; on `openAt` the screen lights and the clinic site appears ──
export const PhoneOpen: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const p = prog(t, at.openAt, 0.6);
	const x = 200;
	const y = 40;
	const w = 300;
	const h = 600;
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={395} cy={665} rx={210} ry={34} />
			<ellipse cx={350} cy={340} rx={250} ry={300} fill={C.teal} opacity={0.32 * p} filter={`url(#${uid}-blur40)`} />
			<Phone u={uid} x={x} y={y} w={w} h={h} rot={-7} lit={p}>
				<Site u={uid} x={x + 14} y={y + 50} w={w - 28} h={h - 60} p={p * 1.6} brand={brand} />
			</Phone>
			{at.openAt !== undefined && <Ripple x={350} y={360} t={t} at={at.openAt - 0.05} max={150} />}
		</svg>
	);
};

// ── S05: a static clinic page; the cursor closes it on `closeAt`; the booking button drops away on `dimAt` ──
export const PageClose: React.FC<ObjProps> = ({t, at, uid}) => {
	const fold = prog(t, at.closeAt, 0.5);
	const drop = prog(t, at.dimAt, 0.5);
	const W = 500;
	const H = 600;
	const px = 100;
	const py = 30;
	// cursor glides to the ✕ and clicks on closeAt
	const arrive = at.closeAt ?? 0;
	const cp = easeOut(interpolate(t, [arrive - 0.7, arrive - 0.05], [0, 1], clamp));
	const xX = px + 40;
	const xY = py + 32;
	const cur = {x: interpolate(cp, [0, 1], [560, xX + 4]), y: interpolate(cp, [0, 1], [560, xY + 6])};
	const btnColor = drop > 0.05 ? '#59626A' : undefined;
	return (
		<div style={{position: 'relative', width: '100%', height: '100%', perspective: 1600}}>
			<svg width="100%" height="100%" viewBox="0 0 700 700" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				<Defs u={uid} />
				<Shadow u={uid} cx={370} cy={650} rx={260} ry={30} a={0.55 - 0.25 * fold} />
			</svg>
			<div
				style={{
					position: 'absolute',
					left: `${(px / 700) * 100}%`,
					top: `${(py / 700) * 100}%`,
					width: `${(W / 700) * 100}%`,
					height: `${(H / 700) * 100}%`,
					transform: `rotateX(${fold * 38}deg)`,
					transformOrigin: '50% 100%',
					opacity: 1 - 0.2 * fold,
					filter: `brightness(${1 - 0.35 * fold})`,
				}}
			>
				<svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{overflow: 'visible'}}>
					<Defs u={`${uid}p`} />
					<rect x={0} y={0} width={W} height={H} rx={26} fill="#353B41" />
					<rect x={0} y={0} width={W} height={H} rx={26} fill={`url(#${uid}p-glass)`} stroke="#FFFFFF" strokeOpacity={0.28} strokeWidth={2} />
					<path d={`M26 0 H${W - 26} A26 26 0 0 1 ${W} 26 V64 H0 V26 A26 26 0 0 1 26 0 Z`} fill="#2A2F34" />
					<circle cx={40} cy={32} r={13} fill={fold > 0 ? C.teal : '#5A6268'} />
					<path d="M34 26 L46 38 M46 26 L34 38" stroke="#15181B" strokeWidth={3.5} strokeLinecap="round" />
					<circle cx={74} cy={32} r={11} fill="#5A6268" />
					<circle cx={104} cy={32} r={11} fill="#5A6268" />
					<rect x={150} y={22} width={W - 180} height={22} rx={11} fill="#20252A" />
					{/* the still photo */}
					<rect x={28} y={88} width={W - 56} height={200} rx={14} fill={`url(#${uid}p-photo)`} />
					<path d={`M28 250 L150 170 L230 230 L320 150 L${W - 28} 250 V274 A14 14 0 0 1 ${W - 42} 288 H42 A14 14 0 0 1 28 274 Z`} fill="#3E454B" />
					<circle cx={380} cy={140} r={26} fill="#D7DCE0" />
					<rect x={28} y={88} width={W - 56} height={200} rx={14} fill={`url(#${uid}p-dots)`} opacity={0.35} />
					{/* a wall of text */}
					{[0, 1, 2, 3, 4, 5, 6].map((k) => (
						<rect key={k} x={28 + (k % 3) * 22} y={312 + k * 24} width={W - 56 - (k % 3) * 22 - (k === 6 ? 160 : 0)} height={11} rx={5.5} fill="#7B848B" opacity={0.75} />
					))}
				</svg>
			</div>
			<svg width="100%" height="100%" viewBox="0 0 700 700" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				{/* the booking button, never reached: it falls away and goes gray */}
				<g transform={`translate(${350} ${py + H - 52 + drop * 70}) rotate(${drop * 7})`} opacity={1 - 0.25 * drop}>
					{!btnColor && <rect x={-130} y={-30} width={260} height={60} rx={30} fill={C.teal} opacity={0.55} filter={`url(#${uid}-blur20)`} />}
					<rect x={-130} y={-30} width={260} height={60} rx={30} fill={btnColor ?? `url(#${uid}-tealbtn)`} />
					<rect x={-60} y={-7} width={120} height={14} rx={7} fill={C.onTeal} opacity={0.85} />
				</g>
				{at.closeAt !== undefined && <Ripple x={xX} y={xY} t={t} at={at.closeAt} max={90} />}
				<Cursor x={cur.x} y={cur.y} />
			</svg>
		</div>
	);
};

// ── S06: the clinic's site on a tall phone; on `moveAt` its layers come apart in depth; on `scrollAt` the scroll thumb runs ──
export const SiteLayers: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const m = prog(t, at.moveAt, 0.7);
	const s = prog(t, at.scrollAt, 0.9);
	const Mark = brand?.Mark;
	const x = 330;
	const y = 40;
	const w = 300;
	const h = 610;
	// layers fly out to the far side (left), stacked in depth
	const layer = (k: number, from: [number, number], to: [number, number], cw: number, ch: number, body: React.ReactNode) => {
		const q = easeOut((m - k * 0.12) / 0.75);
		const lx = interpolate(q, [0, 1], [from[0], to[0]]);
		const ly = interpolate(q, [0, 1], [from[1], to[1]]);
		return (
			<g transform={`translate(${lx} ${ly}) rotate(${-5 * q})`} opacity={q}>
				<rect x={10} y={16} width={cw} height={ch} rx={18} fill="#000" opacity={0.45} filter={`url(#${uid}-blur20)`} />
				<rect x={0} y={0} width={cw} height={ch} rx={18} fill="#22282D" />
				<rect x={0} y={0} width={cw} height={ch} rx={18} fill={`url(#${uid}-glass)`} stroke={C.tealLit} strokeOpacity={0.55} strokeWidth={2} />
				{body}
			</g>
		);
	};
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={500} cy={668} rx={190} ry={30} />
			<ellipse cx={470} cy={330} rx={200} ry={290} fill={C.teal} opacity={0.28} filter={`url(#${uid}-blur40)`} />
			<Phone u={uid} x={x} y={y} w={w} h={h} rot={4} lit={1}>
				<Site u={uid} x={x + 14} y={y + 50} w={w - 28} h={h - 60} p={2} brand={brand} named scroll={s * 70} />
				{/* scroll thumb */}
				<rect x={x + w - 30} y={y + 90 + s * 380} width={8} height={90} rx={4} fill={C.tealLit} opacity={0.9} />
			</Phone>
			{layer(
				0,
				[x + 20, y + 120],
				[30, 70],
				250,
				160,
				<>
					<rect x={10} y={10} width={230} height={140} rx={12} fill={`url(#${uid}-hero)`} />
					<ellipse cx={125} cy={86} rx={70} ry={40} fill={C.teal} opacity={0.5} filter={`url(#${uid}-blur20)`} />
					<g transform="translate(95 40) scale(0.6)">
						<path d="M30 12 C18 12 10 22 10 36 C10 52 18 60 22 74 C25 86 28 94 34 94 C41 94 41 76 50 76 C59 76 59 94 66 94 C72 94 75 86 78 74 C82 60 90 52 90 36 C90 22 82 12 70 12 C62 12 57 17 50 17 C43 17 38 12 30 12 Z" fill="#E9FBFA" />
					</g>
				</>,
			)}
			{layer(
				1,
				[x + 30, y + 330],
				[60, 300],
				240,
				96,
				<>
					{Mark && (
						<foreignObject x={176} y={24} width={48} height={48}>
							<Mark size={48} color={C.teal} />
						</foreignObject>
					)}
					<text x={164} y={60} textAnchor="end" fontFamily={FACE.ui.family} fontWeight={800} fontSize={26} fill={C.text}>
						{brand?.name ?? ''}
					</text>
				</>,
			)}
			{layer(
				2,
				[x + 50, y + 470],
				[110, 460],
				200,
				70,
				<>
					<rect x={14} y={12} width={172} height={46} rx={23} fill={`url(#${uid}-tealbtn)`} />
					<rect x={60} y={29} width={80} height={12} rx={6} fill={C.onTeal} />
				</>,
			)}
		</svg>
	);
};

// ── S09: the booking button rises; the cursor taps it on `tapAt` (ripple + check tile) ──
export const BookButton: React.FC<ObjProps> = ({t, at, uid}) => {
	const rise = easeOut((t - 0.1) / 0.55);
	const tapAt = at.tapAt ?? 1;
	const press = Math.max(0, Math.sin(Math.PI * interpolate(t, [tapAt - 0.02, tapAt + 0.22], [0, 1], clamp)));
	const cp = easeOut(interpolate(t, [tapAt - 0.75, tapAt - 0.04], [0, 1], clamp));
	const tip = {x: interpolate(cp, [0, 1], [640, 405]), y: interpolate(cp, [0, 1], [690, 470])};
	const ok = backOut(prog(t, tapAt + 0.12, 0.35));
	const Check = ICONS.check;
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			{/* the site behind, as a glass card */}
			<Shadow u={uid} cx={380} cy={660} rx={230} ry={28} a={0.4} />
			<g opacity={0.9}>
				<rect x={160} y={40} width={380} height={600} rx={34} fill="#262C31" />
				<rect x={160} y={40} width={380} height={600} rx={34} fill={`url(#${uid}-glass)`} stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={2} />
				<rect x={186} y={70} width={328} height={170} rx={18} fill={`url(#${uid}-hero)`} />
				<ellipse cx={350} cy={160} rx={110} ry={50} fill={C.teal} opacity={0.35} filter={`url(#${uid}-blur20)`} />
				<rect x={250} y={264} width={230} height={18} rx={9} fill={C.text} opacity={0.85} />
				<rect x={300} y={294} width={180} height={18} rx={9} fill={C.text} opacity={0.85} />
				<rect x={270} y={328} width={210} height={10} rx={5} fill="#6E777E" />
			</g>
			<g transform={`translate(0 ${(1 - rise) * 120})`} opacity={rise}>
				<g transform={`translate(350 470) scale(${1 - 0.06 * press}) translate(-350 -470)`}>
					<rect x={80} y={400} width={540} height={140} rx={70} fill={C.teal} opacity={0.65 + 0.3 * press} filter={`url(#${uid}-blur40)`} />
					<rect x={80} y={400} width={540} height={140} rx={70} fill={`url(#${uid}-tealbtn)`} />
					<rect x={84} y={404} width={532} height={60} rx={56} fill="#FFFFFF" opacity={0.16} />
					<text x={410} y={492} textAnchor="middle" fontFamily={FACE.heavy.family} fontWeight={800} fontSize={60} fill={C.onTeal}>
						احجز موعدك
					</text>
					{/* calendar glyph */}
					<g transform="translate(150 432)" fill="none" stroke={C.onTeal} strokeWidth={7} strokeLinejoin="round">
						<rect x={0} y={8} width={70} height={64} rx={10} />
						<path d="M0 28 H70 M18 0 V16 M52 0 V16" strokeLinecap="round" />
					</g>
				</g>
				<Ripple x={405} y={470} t={t} at={tapAt} max={170} />
				<g transform={`translate(560 330) scale(${ok}) translate(-55 -55)`}>
					<svg width={110} height={110} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
						<g filter={`url(#${uid}-glow)`}>
							<Check c={C.teal} />
						</g>
					</svg>
				</g>
			</g>
			{cp > 0 && <Cursor x={tip.x} y={tip.y + 2 * press} s={1.9} />}
		</svg>
	);
};

// ── S12: a glass comment bubble; the word types in from `typeAt`; the send button lights on `sendAt` ──
export const CommentBubble: React.FC<ObjProps & {word?: string}> = ({t, at, uid, word = 'سينما'}) => {
	const typeAt = at.typeAt ?? 0.4;
	const n = Math.round(word.length * interpolate(t, [typeAt, typeAt + 0.45], [0, 1], clamp));
	const sent = prog(t, at.sendAt, 0.3);
	const blink = Math.floor(t * 2.2) % 2 === 0 ? 1 : 0.15;
	return (
		<div style={{position: 'relative', width: '100%', height: '100%'}}>
			<svg width="100%" height="100%" viewBox="0 0 700 700" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				<Defs u={uid} />
				{/* earlier comments, faint */}
				{[0, 1].map((k) => (
					<g key={k} opacity={0.4 - k * 0.12} transform={`translate(0 ${60 + k * 100})`}>
						<circle cx={600} cy={40} r={34} fill="#59626A" />
						<rect x={330} y={14} width={230} height={52} rx={26} fill="#2E353B" stroke="#FFFFFF" strokeOpacity={0.12} />
						<rect x={360} y={34} width={170} height={12} rx={6} fill="#7B848B" />
					</g>
				))}
				<Shadow u={uid} cx={380} cy={560} rx={270} ry={30} a={0.5} />
				<ellipse cx={350} cy={400} rx={300} ry={130} fill={C.teal} opacity={0.18 + 0.2 * sent} filter={`url(#${uid}-blur40)`} />
				{/* bubble with a tail on the reading side */}
				<path d="M110 300 H590 A50 50 0 0 1 640 350 V450 A50 50 0 0 1 590 500 H600 L640 560 L540 500 H110 A50 50 0 0 1 60 450 V350 A50 50 0 0 1 110 300 Z" fill="#2B3237" />
				<path d="M110 300 H590 A50 50 0 0 1 640 350 V450 A50 50 0 0 1 590 500 H600 L640 560 L540 500 H110 A50 50 0 0 1 60 450 V350 A50 50 0 0 1 110 300 Z" fill={`url(#${uid}-glass)`} stroke="#FFFFFF" strokeOpacity={0.4} strokeWidth={2.5} />
				{/* avatar (halftone gray) */}
				<circle cx={570} cy={400} r={46} fill="#8E969C" />
				<circle cx={570} cy={386} r={17} fill="#C9CED3" />
				<path d="M538 432 C542 410 598 410 602 432 Z" fill="#C9CED3" />
				<circle cx={570} cy={400} r={46} fill={`url(#${uid}-dots)`} opacity={0.4} />
				<circle cx={570} cy={400} r={46} fill="none" stroke="#FFFFFF" strokeWidth={4} />
				{/* send button */}
				<g transform={`translate(140 400) scale(${1 + 0.15 * Math.sin(Math.PI * sent)})`}>
					{sent > 0 && <circle r={60} fill={C.teal} opacity={0.6 * sent} filter={`url(#${uid}-blur20)`} />}
					<circle r={46} fill={sent > 0 ? `url(#${uid}-tealbtn)` : '#3A4247'} stroke={sent > 0 ? 'none' : '#6E777E'} strokeWidth={3} />
					<path d="M18 0 L-16 -16 L-8 0 L-16 16 Z" fill={sent > 0 ? C.onTeal : '#8A9298'} />
				</g>
			</svg>
			<div
				style={{
					position: 'absolute',
					right: `${(200 / 700) * 100}%`,
					top: `${(338 / 700) * 100}%`,
					height: `${(124 / 700) * 100}%`,
					display: 'flex',
					alignItems: 'center',
					direction: 'rtl',
					gap: '0.08em',
					fontFamily: FACE.heavy.family,
					fontWeight: 800,
					fontSize: 'calc(var(--obj, 700px) * 0.12)',
					color: C.text,
				}}
			>
				<span>{word.slice(0, n)}</span>
				{sent < 1 && <span style={{display: 'inline-block', width: '0.07em', height: '0.9em', background: C.tealLit, opacity: blink}} />}
			</div>
		</div>
	);
};
