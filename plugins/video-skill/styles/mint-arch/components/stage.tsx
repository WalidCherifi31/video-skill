// The stage (style.md §1, §2, §6): ground + glow arch (never change), arch frames, avatar busts, and the small
// marks every film uses (pop, pills, stamps, number dots, the AI sparkle, ✓ / ✗). All SVG in the 1080 × 1920 frame.
import React from 'react';
import {interpolate, random} from 'remotion';
import {FACE} from './fonts';
import {C} from './palette';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const FPS = 30;

/** shared SVG defs: shadows, arch fill, glow blur */
export const Defs: React.FC = () => (
	<defs>
		<filter id="ma-shadow" x="-30%" y="-30%" width="160%" height="170%">
			<feDropShadow dx="0" dy="12" stdDeviation="15" floodColor="#0F1A16" floodOpacity="0.12" />
		</filter>
		<filter id="ma-shadow-s" x="-30%" y="-30%" width="160%" height="180%">
			<feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#0F1A16" floodOpacity="0.14" />
		</filter>
		<filter id="ma-glow" x="-20%" y="-20%" width="140%" height="140%">
			<feGaussianBlur stdDeviation="22" />
		</filter>
		<filter id="ma-gray">
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<linearGradient id="ma-ground" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor={C.ground} />
			<stop offset="0.62" stopColor={C.ground} />
			<stop offset="1" stopColor={C.groundLow} />
		</linearGradient>
		<linearGradient id="ma-arch" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor={C.archTop} />
			<stop offset="1" stopColor="#FFFFFF" />
		</linearGradient>
		<linearGradient id="ma-glowfill" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor={C.glow} stopOpacity="0.35" />
			<stop offset="1" stopColor={C.glow} stopOpacity="0.15" />
		</linearGradient>
		<linearGradient id="ma-phone" x1="0" y1="0" x2="0" y2="1">
			<stop offset="0" stopColor={C.phoneTop} />
			<stop offset="1" stopColor={C.phoneLow} />
		</linearGradient>
	</defs>
);

/** rounded-top window: semicircle top, small bottom corners */
export const archPath = (x: number, y: number, w: number, h: number, rb = 34) => {
	const r = w / 2;
	return `M ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} L ${x + w} ${y + h - rb} Q ${x + w} ${y + h} ${x + w - rb} ${y + h} L ${x + rb} ${y + h} Q ${x} ${y + h} ${x} ${y + h - rb} Z`;
};

/** ground + the big soft glow arch behind the stage (§3) */
export const Ground: React.FC<{glow?: number; bare?: boolean}> = ({glow = 1, bare}) => (
	<>
		{bare ? null : <rect width={1080} height={1920} fill="url(#ma-ground)" />}
		<g opacity={glow}>
			<path d={archPath(110, 600, 860, 1500, 0)} fill="url(#ma-glowfill)" />
			<path d={archPath(110, 600, 860, 1500, 0)} fill="none" stroke={C.glow} strokeWidth={44} filter="url(#ma-glow)" opacity={0.9} />
		</g>
	</>
);

/** pop (§7): scale 0.85 → 1.04 → 1 and fade over 8 frames from frame `at`, about (x, y) */
export const popK = (frame: number, at: number, d = 8) => interpolate(frame, [at, at + d], [0, 1], cl);
/** `sfx`: the sound role the style places on this pop (sfx.ts; default 'pop') */
export const Pop: React.FC<{frame: number; at: number; x: number; y: number; children: React.ReactNode; d?: number; sfx?: string}> = ({frame, at, x, y, children, d = 8}) => {
	const p = popK(frame, at, d);
	if (p <= 0) return null;
	const s = interpolate(p, [0, 0.6, 1], [0.85, 1.04, 1]);
	return (
		<g opacity={Math.min(1, p * 1.6)} transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>
			{children}
		</g>
	);
};

let uid = 0;
/** arch frame (§6): accent outline, light fill, shadow; children are clipped to it. `ghost` = dashed gray. */
export const Arch: React.FC<{x: number; y: number; w: number; h: number; ghost?: number; dashed?: string; stroke?: number; children?: React.ReactNode; num?: number}> = ({x, y, w, h, ghost = 0, dashed, stroke = 10, children, num}) => {
	const id = React.useMemo(() => `ma-clip-${uid++}`, []);
	const d = archPath(x, y, w, h);
	return (
		<g>
			<clipPath id={id}>
				<path d={d} />
			</clipPath>
			<path d={d} fill="url(#ma-arch)" filter="url(#ma-shadow)" />
			<g clipPath={`url(#${id})`}>
				<g opacity={1 - 0.65 * ghost} filter={ghost > 0.5 ? 'url(#ma-gray)' : undefined}>{children}</g>
			</g>
			{ghost > 0 ? <path d={d} fill="none" stroke={C.ghost} strokeWidth={stroke * 0.7} strokeDasharray="22 16" opacity={ghost} /> : null}
			<path d={d} fill="none" stroke={dashed ?? C.accent} strokeWidth={stroke} strokeDasharray={dashed ? '24 16' : undefined} opacity={1 - ghost} />
			{num ? <NumDot x={x + w / 2} y={y} n={num} r={Math.max(22, w * 0.085)} /> : null}
		</g>
	);
};

const DIG = '٠١٢٣٤٥٦٧٨٩';
export const NumDot: React.FC<{x: number; y: number; n: number; r?: number}> = ({x, y, n, r = 24}) => (
	<g>
		<circle cx={x} cy={y} r={r + 5} fill="#fff" />
		<circle cx={x} cy={y} r={r} fill={C.primary} />
		<text x={x} y={y + r * 0.42} textAnchor="middle" fontFamily={FACE} fontWeight={900} fontSize={r * 1.25} fill="#fff">{DIG[n]}</text>
	</g>
);

// ---------- avatars (§6): flat busts drawn in a 400 × 400 box, bottom edge = chest cut ----------
export type Look = {
	hair?: 'short' | 'side' | 'curly' | 'bald' | 'hijab';
	hairColor?: string;
	beard?: 'none' | 'trim' | 'full';
	top: {kind: 'tee' | 'coat'; color: string}; // coat = white coat over a scrub of `color`
	hijab?: string;
	skin?: string;
	glasses?: boolean;
};
export type Expr = 'smile' | 'worried' | 'open' | 'proud';

export const Avatar: React.FC<{look: Look; expr?: Expr; x: number; y: number; s: number}> = ({look, expr = 'smile', x, y, s}) => {
	const skin = look.skin ?? C.skin;
	const hc = look.hairColor ?? C.hair;
	const cx = 200, cy = 175; // head centre
	const top = look.top;
	const brows = expr === 'worried' ? [`M 150 152 L 182 146`, `M 218 146 L 250 152`] : expr === 'open' ? [`M 150 140 L 182 136`, `M 218 136 L 250 140`] : [`M 150 146 L 182 143`, `M 218 143 L 250 146`];
	const mouth =
		expr === 'open' ? <ellipse cx={cx} cy={222} rx={13} ry={16} fill="#6B2A22" />
		: expr === 'worried' ? <path d="M 182 228 Q 200 216 218 228" fill="none" stroke="#6B2A22" strokeWidth={6} strokeLinecap="round" />
		: <path d={expr === 'proud' ? 'M 174 214 Q 200 244 226 214 Z' : 'M 178 216 Q 200 236 222 216'} fill={expr === 'proud' ? '#6B2A22' : 'none'} stroke="#6B2A22" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
	return (
		<g transform={`translate(${x} ${y}) scale(${s}) translate(-200 -400)`}>
			{/* body */}
			{top.kind === 'tee' ? (
				<path d="M 70 400 L 82 318 Q 92 286 140 280 L 260 280 Q 308 286 318 318 L 330 400 Z" fill={top.color} />
			) : (
				<>
					<path d="M 66 400 L 80 318 Q 90 284 140 278 L 260 278 Q 310 284 320 318 L 334 400 Z" fill={C.coat} />
					<path d="M 160 280 L 200 352 L 240 280 Z" fill={top.color} />
					<path d="M 140 278 L 200 400 M 260 278 L 200 400" stroke={C.coatShade} strokeWidth={8} fill="none" />
					<path d="M 150 279 L 200 360 L 160 300 Z M 250 279 L 200 360 L 240 300 Z" fill={C.coatShade} />
					<rect x={252} y={330} width={40} height={8} rx={4} fill={C.coatShade} />
				</>
			)}
			{/* neck */}
			{look.hair === 'hijab' ? null : <rect x={176} y={238} width={48} height={52} rx={14} fill={look.skin ? skin : C.skinShade} />}
			{/* hijab back + drape */}
			{look.hair === 'hijab' ? <path d={`M ${cx - 104} ${cy + 10} Q ${cx - 108} ${cy - 112} ${cx} ${cy - 114} Q ${cx + 108} ${cy - 112} ${cx + 104} ${cy + 10} L 312 300 Q 290 330 200 332 Q 110 330 88 300 Z`} fill={look.hijab ?? C.teal} /> : null}
			{/* ears */}
			{look.hair === 'hijab' ? null : (
				<>
					<circle cx={cx - 88} cy={cy + 8} r={18} fill={skin} />
					<circle cx={cx + 88} cy={cy + 8} r={18} fill={skin} />
				</>
			)}
			{/* head */}
			<ellipse cx={cx} cy={cy} rx={look.hair === 'hijab' ? 74 : 86} ry={look.hair === 'hijab' ? 86 : 92} fill={skin} />
			{/* beard */}
			{look.beard === 'trim' ? <path d={`M ${cx - 84} ${cy + 4} Q ${cx - 78} ${cy + 96} ${cx} ${cy + 100} Q ${cx + 78} ${cy + 96} ${cx + 84} ${cy + 4} Q ${cx + 70} ${cy + 64} ${cx} ${cy + 64} Q ${cx - 70} ${cy + 64} ${cx - 84} ${cy + 4} Z`} fill={hc} opacity={0.9} /> : null}
			{look.beard === 'full' ? <path d={`M ${cx - 86} ${cy - 4} Q ${cx - 84} ${cy + 112} ${cx} ${cy + 116} Q ${cx + 84} ${cy + 112} ${cx + 86} ${cy - 4} Q ${cx + 70} ${cy + 56} ${cx} ${cy + 58} Q ${cx - 70} ${cy + 56} ${cx - 86} ${cy - 4} Z`} fill={hc} /> : null}
			{/* hair */}
			{look.hair === 'short' || look.hair === undefined ? <path d={`M ${cx - 90} ${cy - 4} Q ${cx - 96} ${cy - 110} ${cx} ${cy - 104} Q ${cx + 96} ${cy - 110} ${cx + 90} ${cy - 4} Q ${cx + 80} ${cy - 50} ${cx + 40} ${cy - 56} Q ${cx} ${cy - 40} ${cx - 50} ${cy - 56} Q ${cx - 82} ${cy - 50} ${cx - 90} ${cy - 4} Z`} fill={hc} /> : null}
			{look.hair === 'side' ? <path d={`M ${cx - 90} ${cy - 2} Q ${cx - 100} ${cy - 112} ${cx + 10} ${cy - 106} Q ${cx + 100} ${cy - 100} ${cx + 90} ${cy - 2} Q ${cx + 84} ${cy - 60} ${cx + 30} ${cy - 62} Q ${cx - 40} ${cy - 66} ${cx - 72} ${cy - 30} Z`} fill={hc} /> : null}
			{look.hair === 'curly' ? (
				<g fill={hc}>
					{[-80, -48, -16, 16, 48, 80].map((dx, i) => <circle key={i} cx={cx + dx} cy={cy - 74 + Math.abs(dx) * 0.32} r={34} />)}
					{[-88, 88].map((dx, i) => <circle key={`s${i}`} cx={cx + dx} cy={cy - 24} r={22} />)}
				</g>
			) : null}
			{look.hair === 'bald' ? <path d={`M ${cx - 88} ${cy + 2} Q ${cx - 92} ${cy - 40} ${cx - 76} ${cy - 46} L ${cx - 72} ${cy - 6} Z M ${cx + 88} ${cy + 2} Q ${cx + 92} ${cy - 40} ${cx + 76} ${cy - 46} L ${cx + 72} ${cy - 6} Z`} fill={hc} /> : null}
			{look.hair === 'hijab' ? <path d={`M ${cx - 80} ${cy - 6} Q ${cx - 84} ${cy - 100} ${cx} ${cy - 102} Q ${cx + 84} ${cy - 100} ${cx + 80} ${cy - 6} Q ${cx + 70} ${cy - 66} ${cx} ${cy - 70} Q ${cx - 70} ${cy - 66} ${cx - 80} ${cy - 6} Z`} fill={look.hijab ?? C.teal} /> : null}
			{/* face */}
			<circle cx={cx - 52} cy={cy + 34} r={17} fill={C.cheek} opacity={0.75} />
			<circle cx={cx + 52} cy={cy + 34} r={17} fill={C.cheek} opacity={0.75} />
			{brows.map((b, i) => <path key={i} d={b} stroke={hc === C.hair ? '#2A1A10' : hc} strokeWidth={9} strokeLinecap="round" fill="none" />)}
			<circle cx={cx - 34} cy={cy + 2} r={expr === 'open' ? 11 : 10} fill="#1B120C" />
			<circle cx={cx + 34} cy={cy + 2} r={expr === 'open' ? 11 : 10} fill="#1B120C" />
			{look.glasses ? (
				<g fill="none" stroke="#2A1A10" strokeWidth={6}>
					<circle cx={cx - 34} cy={cy + 2} r={26} />
					<circle cx={cx + 34} cy={cy + 2} r={26} />
					<path d={`M ${cx - 8} ${cy} L ${cx + 8} ${cy}`} />
				</g>
			) : null}
			{mouth}
		</g>
	);
};

// ---------- marks ----------
export const Pill: React.FC<{x: number; y: number; text: string; color?: string; size?: number; fill?: boolean}> = ({x, y, text, color = C.negative, size = 40, fill = true}) => {
	const w = text.length * size * 0.56 + size * 1.6;
	const h = size * 1.7;
	return (
		<g filter="url(#ma-shadow-s)">
			<rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill ? color : '#fff'} stroke={color} strokeWidth={fill ? 0 : 4} />
			<text x={x} y={y + size * 0.36} textAnchor="middle" direction="rtl" fontFamily={FACE} fontWeight={900} fontSize={size} fill={fill ? '#fff' : color}>{text}</text>
		</g>
	);
};

/** rotated stamp (§6): lands with a small bounce over 8 frames from `at` */
export const Stamp: React.FC<{x: number; y: number; text: string; frame: number; at: number; color?: string; rot?: number; size?: number}> = ({x, y, text, frame, at, color = C.negative, rot = -9, size = 46}) => {
	const p = popK(frame, at, 8);
	if (p <= 0) return null;
	const s = interpolate(p, [0, 0.55, 0.8, 1], [1.5, 0.94, 1.03, 1]);
	const w = text.length * size * 0.56 + size * 1.3;
	const h = size * 1.75;
	return (
		<g opacity={Math.min(1, p * 2)} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} filter="url(#ma-shadow-s)">
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={color} />
			<rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx={6} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={3} />
			<text x={0} y={size * 0.36} textAnchor="middle" direction="rtl" fontFamily={FACE} fontWeight={900} fontSize={size} fill="#fff">{text}</text>
		</g>
	);
};

/** the AI mark: a ✨ cluster (one big four-point sparkle, two small), generic on purpose (no product logo) */
export const Sparkle: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = C.accent}) => {
	const star = (cx: number, cy: number, r: number) => `M ${cx} ${cy - r} Q ${cx + r * 0.16} ${cy - r * 0.16} ${cx + r} ${cy} Q ${cx + r * 0.16} ${cy + r * 0.16} ${cx} ${cy + r} Q ${cx - r * 0.16} ${cy + r * 0.16} ${cx - r} ${cy} Q ${cx - r * 0.16} ${cy - r * 0.16} ${cx} ${cy - r} Z`;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
			<path d={star(-8, 8, 46)} />
			<path d={star(40, -36, 20)} />
			<path d={star(36, 42, 13)} />
		</g>
	);
};

/** ✓ and ✗ drawn stroke by stroke over 6 frames from `at` (§7) */
export const Tick: React.FC<{x: number; y: number; s?: number; frame: number; at: number; color?: string}> = ({x, y, s = 1, frame, at, color = C.accent}) => {
	const p = interpolate(frame, [at, at + 6], [0, 1], cl);
	if (p <= 0) return null;
	return <path d={`M ${x - 22 * s} ${y} L ${x - 6 * s} ${y + 16 * s} L ${x + 24 * s} ${y - 18 * s}`} fill="none" stroke={color} strokeWidth={9 * s} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />;
};
export const Cross: React.FC<{x: number; y: number; r: number; frame: number; at: number; w?: number}> = ({x, y, r, frame, at, w = 12}) => {
	const a = interpolate(frame, [at, at + 3], [0, 1], cl);
	const b = interpolate(frame, [at + 3, at + 6], [0, 1], cl);
	if (a <= 0) return null;
	return (
		<g stroke={C.negative} strokeWidth={w} strokeLinecap="round" fill="none">
			<path d={`M ${x + r} ${y - r} L ${x - r} ${y + r}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} />
			{b > 0 ? <path d={`M ${x - r} ${y - r} L ${x + r} ${y + r}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - b} /> : null}
		</g>
	);
};

/** text helper in the film face */
export const T: React.FC<{x: number; y: number; size: number; children: React.ReactNode; color?: string; w?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, size, children, color = C.text, w = 900, anchor = 'middle'}) => (
	<text x={x} y={y} textAnchor={anchor} direction="rtl" fontFamily={FACE} fontWeight={w} fontSize={size} fill={color}>{children}</text>
);

/** end-card confetti (§6): soft dots in the greens, drifting down slowly; fades in over 8 frames from `at` */
/** `keepOut` [x0, y0, x1, y1]: no dots there (the headline band) */
export const Confetti: React.FC<{frame: number; at: number; n?: number; keepOut?: [number, number, number, number]}> = ({frame, at, n = 80, keepOut}) => {
	const p = popK(frame, at, 8);
	if (p <= 0) return null;
	const t = (frame - at) / FPS;
	const cols = [C.accent, C.glow, C.primary, '#9FE3C6'];
	return (
		<g opacity={p}>
			{Array.from({length: n}, (_, i) => {
				const x = random(`cx${i}`) * 1080;
				const y0 = random(`cy${i}`) * 1920;
				const v = 14 + random(`cv${i}`) * 26;
				const y = ((y0 + v * t) % 1960) - 20;
				const r = 3 + random(`cr${i}`) * 7;
				if (keepOut && x > keepOut[0] && x < keepOut[2] && y > keepOut[1] && y < keepOut[3]) return null;
				return <circle key={i} cx={x + Math.sin(t * 1.3 + i) * 6} cy={y} r={r} fill={cols[i % cols.length]} opacity={0.55 + random(`co${i}`) * 0.4} />;
			})}
		</g>
	);
};

// ---------- phone + UI (§6) ----------
export type Rect = {x: number; y: number; w: number; h: number};
/** a phone (black frame, rounded); children draw in screen coordinates, clipped to the screen `s` */
export const Phone: React.FC<{x: number; y: number; w: number; h: number; screen?: string; children?: (s: Rect) => React.ReactNode}> = ({x, y, w, h, screen = '#fff', children}) => {
	const id = React.useMemo(() => `ma-phone-${uid++}`, []);
	const s = {x: x + 16, y: y + 16, w: w - 32, h: h - 32};
	return (
		<g>
			<rect x={x} y={y} width={w} height={h} rx={66} fill="#14181A" filter="url(#ma-shadow)" />
			<clipPath id={id}>
				<rect x={s.x} y={s.y} width={s.w} height={s.h} rx={52} />
			</clipPath>
			<g clipPath={`url(#${id})`}>
				<rect x={s.x} y={s.y} width={s.w} height={s.h} fill={screen} />
				{children?.(s)}
			</g>
			<rect x={x + w / 2 - 70} y={y + 34} width={140} height={36} rx={18} fill="#14181A" />
		</g>
	);
};

/** speech / chat bubble: rounded box with a tail at the bottom (`tail` = x of the tail tip) */
export const Bubble: React.FC<{x: number; y: number; w: number; h: number; fill?: string; tail?: number; children?: React.ReactNode; r?: number}> = ({x, y, w, h, fill = '#fff', tail, children, r = 34}) => (
	<g>
		<g filter="url(#ma-shadow-s)">
			<rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
			{tail !== undefined ? <path d={`M ${tail - 22} ${y + h - 2} L ${tail} ${y + h + 30} L ${tail + 22} ${y + h - 2} Z`} fill={fill} /> : null}
		</g>
		{children}
	</g>
);

/** three typing dots, bouncing */
export const Typing: React.FC<{x: number; y: number; frame: number; color?: string}> = ({x, y, frame, color = C.ghost}) => (
	<g fill={color}>
		{[0, 1, 2].map((i) => <circle key={i} cx={x + (i - 1) * 30} cy={y - 6 * Math.max(0, Math.sin((frame / 30) * 7 - i * 0.9))} r={9} />)}
	</g>
);

/** notification card (§6): slides down 40 px and fades in over 8 frames from `at`; icon drawn by the caller */
export const Notice: React.FC<{x: number; y: number; w: number; frame: number; at: number; title: string; body: string; icon: React.ReactNode}> = ({x, y, w, frame, at, title, body, icon}) => {
	const p = popK(frame, at, 8);
	if (p <= 0) return null;
	const e = 1 - (1 - p) ** 3;
	const R = x + w - 26;
	return (
		<g opacity={e} transform={`translate(0 ${-40 * (1 - e)})`}>
			<g filter="url(#ma-shadow-s)">
				<rect x={x} y={y} width={w} height={130} rx={30} fill="#fff" />
			</g>
			<g transform={`translate(${R - 34} ${y + 65})`}>{icon}</g>
			<text x={R - 84} y={y + 54} textAnchor="start" direction="rtl" fontFamily={FACE} fontWeight={900} fontSize={30} fill={C.text}>{title}</text>
			<text x={R - 84} y={y + 96} textAnchor="start" direction="rtl" fontFamily={FACE} fontWeight={800} fontSize={26} fill={C.muted}>{body}</text>
			<text x={x + 26} y={y + 54} textAnchor="end" direction="rtl" fontFamily={FACE} fontWeight={800} fontSize={22} fill={C.ghost}>الآن</text>
		</g>
	);
};
