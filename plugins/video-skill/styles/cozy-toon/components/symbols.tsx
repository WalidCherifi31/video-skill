// Floating mood symbols (style.md §6): generic, drawn in code, no real app logos.
import React from 'react';
import {FACE} from './fonts';
import {C} from './palette';

export type Icon = 'alert' | 'chat' | 'mail' | 'doc' | 'bell' | 'check' | 'trophy' | 'heart' | 'star' | 'like' | 'app'
	| 'envelope' | 'calendar' | 'braces' | 'question' | 'dm' | 'okchat' | 'missed' | 'repeat' | 'coin' | 'photo' | 'clinic' | 'text';

const T: React.FC<{y?: number; size: number; fill: string; children: React.ReactNode}> = ({y = 0, size, fill, children}) => (
	<text y={y} dy="0.35em" textAnchor="middle" direction="rtl" fontFamily={FACE} fontWeight={900} fontSize={size} fill={fill}>{children}</text>
);

const Glyph: React.FC<{icon: Icon; tint?: string; text?: string}> = ({icon, tint, text}) => {
	switch (icon) {
		case 'envelope':
			return (
				<g>
					<rect x={-22} y={-30} width={44} height={22} rx={3} fill="#7FBF7A" stroke="#3F7A3B" strokeWidth={2.5} transform="rotate(-8)" />
					<rect x={-30} y={-16} width={60} height={40} rx={4} fill="#F3E3C0" stroke="#A8884F" strokeWidth={3} />
					<path d="M-30 -14 L0 6 L30 -14" fill="none" stroke="#A8884F" strokeWidth={3} strokeLinejoin="round" />
					<T y={14} size={16} fill="#6E5428">د.ك</T>
				</g>
			);
		case 'calendar':
			return (
				<g>
					<rect x={-26} y={-24} width={52} height={50} rx={6} fill="#fff" stroke="#8A8F96" strokeWidth={3} />
					<rect x={-26} y={-24} width={52} height={15} rx={6} fill={C.red} />
					{text && text.includes(' ') && <T y={-16} size={10} fill="#fff">{text.split(' ').slice(1).join(' ')}</T>}
					<T y={9} size={24} fill={C.ink}>{text ? text.split(' ')[0] : '١'}</T>
				</g>
			);
		case 'braces':
			return (
				<g>
					<path transform="scale(0.72)" d="M-30 -36 C -16 -44 -6 -34 0 -34 C 6 -34 16 -44 30 -36 C 44 -26 38 0 30 14 C 26 24 26 44 16 44 C 8 44 8 20 0 20 C -8 20 -8 44 -16 44 C -26 44 -26 24 -30 14 C -38 0 -44 -26 -30 -36 Z" fill="#fff" stroke="#7D8891" strokeWidth={4} />
					<path d="M-26 -6 Q0 2 26 -6" fill="none" stroke="#6F7880" strokeWidth={4} />
					{[-16, 0, 16].map((x) => <rect key={x} x={x - 5} y={-9 + (x ? 2 : 4)} width={10} height={9} rx={2} fill="#AEB6BD" stroke="#5C656D" strokeWidth={1.5} />)}
				</g>
			);
		case 'question':
			return (
				<g>
					<circle r={28} fill={C.blue} />
					<T y={2} size={40} fill="#fff">؟</T>
				</g>
			);
		case 'dm':
			return (
				<g>
					<circle r={28} fill="#8E6CF0" />
					<path d="M-14 0 L16 -13 L6 16 L1 4 Z M1 4 L16 -13" fill="#fff" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
				</g>
			);
		case 'okchat':
			return (
				<g>
					<path d="M0 -28 C 16 -28 28 -16 28 0 C 28 16 16 28 0 28 C -6 28 -11 27 -16 24 L-28 28 L-24 17 C -27 12 -28 6 -28 0 C -28 -16 -16 -28 0 -28 Z" fill={C.green} />
					<path d="M-11 0 L-3 8 L12 -8" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
				</g>
			);
		case 'missed':
			return (
				<g>
					<circle r={28} fill="#fff" stroke={C.red} strokeWidth={4} />
					<path d="M-16 -6 C -10 -12 10 -12 16 -6 L13 2 L6 -1 L6 -6 C 2 -7 -2 -7 -6 -6 L-6 -1 L-13 2 Z" fill={C.red} transform="translate(0 6)" />
					<path d="M-10 -18 L0 -8 M0 -8 V-15 M0 -8 H-7" fill="none" stroke={C.red} strokeWidth={4} strokeLinecap="round" transform="translate(8 0) rotate(-45)" />
				</g>
			);
		case 'repeat':
			return (
				<g fill="none" stroke="#6F7880" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
					<path d="M-20 -4 A 20 18 0 0 1 16 -10 M16 -10 L18 -22 M16 -10 L4 -12" />
					<path d="M20 4 A 20 18 0 0 1 -16 10 M-16 10 L-18 22 M-16 10 L-4 12" />
				</g>
			);
		case 'coin':
			return (
				<g>
					<circle r={26} fill={C.gold} stroke="#B47F12" strokeWidth={4} />
					<circle r={18} fill="none" stroke="#B47F12" strokeWidth={2.5} />
					<T y={1} size={16} fill="#8A5E0A">د.ك</T>
				</g>
			);
		case 'photo':
			return (
				<g>
					{/* a photo (picture frame: sun and hills), not an app logo */}
					<rect x={-28} y={-24} width={56} height={48} rx={6} fill="#DDEFF3" stroke={C.ink} strokeWidth={4} />
					<circle cx={12} cy={-8} r={7} fill={C.gold} />
					<path d="M-24 20 L-8 0 L4 12 L12 4 L24 20 Z" fill={C.green} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
					<path d="M-14 -30 h28" stroke="#E57A5A" strokeWidth={6} strokeLinecap="round" />
				</g>
			);
		case 'clinic':
			return (
				<g>
					<path d="M-26 22 V-6 L0 -26 L26 -6 V22 Z" fill="#fff" stroke="#5E8F96" strokeWidth={4} strokeLinejoin="round" />
					<path transform="translate(0 4) scale(0.32)" d="M-30 -36 C -16 -44 -6 -34 0 -34 C 6 -34 16 -44 30 -36 C 44 -26 38 0 30 14 C 26 24 26 44 16 44 C 8 44 8 20 0 20 C -8 20 -8 44 -16 44 C -26 44 -26 24 -30 14 C -38 0 -44 -26 -30 -36 Z" fill="#5E8F96" />
				</g>
			);
		case 'text':
			return <T size={text && text.length > 3 ? 22 : 30} fill={tint ?? C.ink}>{text}</T>;
		case 'alert':
			return (
				<g>
					<circle r={26} fill={C.red} />
					<rect x={-4.5} y={-16} width={9} height={20} rx={4} fill="#fff" />
					<circle cy={11} r={5} fill="#fff" />
				</g>
			);
		case 'chat':
			return (
				<g>
					<path d="M-26 -18 h52 a8 8 0 0 1 8 8 v24 a8 8 0 0 1 -8 8 h-30 l-14 12 v-12 h-8 a8 8 0 0 1 -8 -8 v-24 a8 8 0 0 1 8 -8 Z" fill={C.blue} />
					{[-12, 0, 12].map((x) => <circle key={x} cx={x} cy={2} r={4} fill="#fff" />)}
				</g>
			);
		case 'mail':
			return (
				<g>
					<rect x={-28} y={-19} width={56} height={38} rx={5} fill="#fff" stroke={C.red} strokeWidth={4} />
					<path d="M-26 -16 L0 4 L26 -16" fill="none" stroke={C.red} strokeWidth={4} strokeLinejoin="round" />
				</g>
			);
		case 'doc':
			return (
				<g>
					<path d="M-20 -26 h28 l12 12 v40 h-40 Z" fill="#fff" stroke="#8A8F96" strokeWidth={3} strokeLinejoin="round" />
					<path d="M-12 -6 h24 M-12 4 h24 M-12 14 h16" stroke="#9AA3AD" strokeWidth={4} />
				</g>
			);
		case 'bell':
			return (
				<g fill={C.gold} stroke="#B47F12" strokeWidth={3}>
					<path d="M-20 14 C -20 -20 -12 -24 0 -24 C 12 -24 20 -20 20 14 L 26 18 L -26 18 Z" />
					<circle cy={24} r={6} />
				</g>
			);
		case 'check':
			return (
				<g>
					<circle r={28} fill={C.green} />
					<path d="M-13 1 L-4 11 L14 -10" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
				</g>
			);
		case 'trophy':
			return (
				<g fill={C.gold} stroke="#B47F12" strokeWidth={3} strokeLinejoin="round">
					<path d="M-18 -24 h36 v14 c0 16 -8 24 -18 24 c-10 0 -18 -8 -18 -24 Z" />
					<path d="M-18 -18 c-14 0 -14 16 0 18 M18 -18 c14 0 14 16 0 18" fill="none" />
					<rect x={-5} y={14} width={10} height={8} />
					<rect x={-14} y={22} width={28} height={8} rx={2} />
				</g>
			);
		case 'heart':
			return <path d="M0 22 C -30 2 -28 -22 -12 -22 C -4 -22 0 -16 0 -12 C 0 -16 4 -22 12 -22 C 28 -22 30 2 0 22 Z" fill={C.red} />;
		case 'star':
			return <path d="M0 -26 L7.6 -8 L26 -8 L11 4 L17 23 L0 12 L-17 23 L-11 4 L-26 -8 L-7.6 -8 Z" fill={C.gold} stroke="#B47F12" strokeWidth={3} strokeLinejoin="round" />;
		case 'like':
			return (
				<g>
					<rect x={-26} y={-26} width={52} height={52} rx={12} fill={C.blue} />
					<path d="M-12 -2 h6 v18 h-6 Z M-4 -2 l8 -14 c4 0 6 3 5 7 l-2 7 h10 c3 0 5 3 4 6 l-4 12 c-1 2 -3 3 -5 3 h-16 Z" fill="#fff" />
				</g>
			);
		case 'app':
			return (
				<g>
					<rect x={-26} y={-26} width={52} height={52} rx={13} fill={tint ?? C.blue} />
					<circle r={11} fill="none" stroke="#fff" strokeWidth={5} />
				</g>
			);
	}
};

/**
 * One floating symbol. `bubble` wraps it in a white speech bubble with a dark outline (the reference's look);
 * `k` = pop progress 0..1 (0 → 1.12 → 1), `tail` = angle of the bubble's tail (deg, towards the head).
 */
export const Symbol: React.FC<{x: number; y: number; icon: Icon; k: number; s?: number; bubble?: boolean; tail?: number; tint?: string; count?: number; text?: string; cross?: number; o?: number}> = ({
	x, y, icon, k, s = 1, bubble = true, tail = 120, tint, count, text, cross = 0, o = 1,
}) => {
	if (k <= 0) return null;
	const pop = k < 0.6 ? (k / 0.6) * 1.12 : 1.12 - ((k - 0.6) / 0.4) * 0.12;
	return (
		<g transform={`translate(${x} ${y}) scale(${s * pop})`} opacity={o}>
			{bubble && (
				<g>
					<g transform={`rotate(${tail})`}>
						<path d="M30 -14 L62 0 L30 14 Z" fill="#fff" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
					</g>
					<circle r={44} fill="#fff" stroke={C.ink} strokeWidth={4} />
					<g transform={`rotate(${tail})`}>
						<path d="M28 -11 L40 0 L28 11 Z" fill="#fff" />
					</g>
				</g>
			)}
			<Glyph icon={icon} tint={tint} text={text} />
			{cross > 0 && <path d={`M-30 -30 L${-30 + 60 * Math.min(1, cross)} ${-30 + 60 * Math.min(1, cross)}`} stroke={C.red} strokeWidth={9} strokeLinecap="round" />}
			{count != null && (
				<g transform="translate(30 -30)">
					<circle r={15} fill={C.red} stroke="#fff" strokeWidth={3} />
					<text textAnchor="middle" y={7} fontSize={20} fontWeight={800} fill="#fff" fontFamily="sans-serif">{count}</text>
				</g>
			)}
		</g>
	);
};

/** 4-point sparkle, `k` 0..1 twinkle */
export const Sparkle: React.FC<{x: number; y: number; s: number; k: number}> = ({x, y, s, k}) => {
	const t = Math.sin(Math.PI * Math.min(1, Math.max(0, k)));
	if (t <= 0.01) return null;
	return <path transform={`translate(${x} ${y}) scale(${s * t}) rotate(${k * 30})`} d="M0 -30 C 4 -6 6 -4 30 0 C 6 4 4 6 0 30 C -4 6 -6 4 -30 0 C -6 -4 -4 -6 0 -30 Z" fill="#fff" stroke="#C9A46A" strokeWidth={3} />;
};

/** vibration zig-zags beside an object; `on` toggles at the buzz rate */
export const Zigzag: React.FC<{x: number; y: number; a: number; s: number}> = ({x, y, a, s}) => (
	<path transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} d="M0 0 L14 -10 L22 6 L36 -6" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
);

/** filters shared by every scene: soft glow, background depth, paper grain */
export const Defs: React.FC = () => (
	<defs>
		<filter id="ct-soft" x="-50%" y="-50%" width="200%" height="200%">
			<feGaussianBlur stdDeviation="30" />
		</filter>
		<filter id="ct-depth">
			<feGaussianBlur stdDeviation="1.4" />
		</filter>
		<filter id="ct-grain" x="0" y="0" width="100%" height="100%">
			<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
			<feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.9 0" />
		</filter>
		<radialGradient id="ct-vig" cx="0.5" cy="0.45" r="0.75">
			<stop offset="0.6" stopColor="#3A2A1A" stopOpacity={0} />
			<stop offset="1" stopColor="#3A2A1A" stopOpacity={0.28} />
		</radialGradient>
	</defs>
);

/** paper grain + vignette over the whole frame (style.md §3) */
export const Finish: React.FC<{w: number; h: number}> = ({w, h}) => (
	<g pointerEvents="none">
		<rect width={w} height={h} filter="url(#ct-grain)" opacity={0.07} style={{mixBlendMode: 'multiply'}} />
		<rect width={w} height={h} fill="url(#ct-vig)" />
	</g>
);

/** dust poof: a puff that grows and fades, k 0 → 1 over ≈ 10 frames */
export const Poof: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => {
	if (k <= 0 || k >= 1) return null;
	return (
		<g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.8 * k)})`} opacity={1 - k} fill="#F4EFE6" stroke="#C9BFAE" strokeWidth={3}>
			{[[-30, 0, 26], [0, -18, 30], [30, 2, 24], [-8, 20, 22], [18, 22, 18]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
		</g>
	);
};
