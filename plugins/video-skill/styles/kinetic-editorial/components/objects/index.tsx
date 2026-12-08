// Hero objects (style.md §6): glossy pseudo-3D shapes drawn in code. Each lives in a 600×600
// box, has a soft drop shadow and a light-to-saturated gradient, and acts on its word.
// `t` = seconds since the scene start; `at` = word-synced action times (seconds since scene start).
import React from 'react';
import {interpolate} from 'remotion';
import {C} from '../tokens';

export type BrandMark = React.FC<{color: string; draw?: number; strokeWidth?: number}>;
/** src: the image of an Icons8 object (`icon`), imported by the video */
export type ObjProps = {t: number; at: Record<string, number>; uid: string; brand?: {Mark: BrandMark}; src?: string};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
/** overshoot pop 0 → 1.08 → 1 */
export const popScale = (x: number) => {
	if (x <= 0) return 0;
	if (x >= 1) return 1;
	const c1 = 1.9;
	const c3 = c1 + 1;
	return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

/** shared defs: drop shadow + gradients by id prefix */
const Defs: React.FC<{uid: string; grads: Record<string, [string, string]>}> = ({uid, grads}) => (
	<defs>
		<filter id={`${uid}-sh`} x="-30%" y="-30%" width="160%" height="160%">
			<feDropShadow dx="10" dy="16" stdDeviation="14" floodColor="#000" floodOpacity="0.22" />
		</filter>
		{Object.entries(grads).map(([k, [a, b]]) => (
			<linearGradient key={k} id={`${uid}-${k}`} x1="0" y1="0" x2="0.35" y2="1">
				<stop offset="0" stopColor={a} />
				<stop offset="1" stopColor={b} />
			</linearGradient>
		))}
		<radialGradient id={`${uid}-hi`} cx="0.32" cy="0.26" r="0.5">
			<stop offset="0" stopColor="#fff" stopOpacity="0.75" />
			<stop offset="1" stopColor="#fff" stopOpacity="0" />
		</radialGradient>
	</defs>
);

/** Glossy lime sphere (the hook's accent). */
export const Sphere: React.FC<ObjProps & {r?: number}> = ({uid, r = 100}) => (
	<svg viewBox={`0 0 ${r * 2.6} ${r * 2.6}`} width={r * 2.6} height={r * 2.6} style={{overflow: 'visible'}}>
		<defs>
			<radialGradient id={`${uid}-sp`} cx="0.36" cy="0.3" r="0.75">
				<stop offset="0" stopColor="#F4FFD6" />
				<stop offset="0.35" stopColor={C.lime} />
				<stop offset="1" stopColor="#7FAE2A" />
			</radialGradient>
			<filter id={`${uid}-sh`} x="-40%" y="-40%" width="180%" height="180%">
				<feDropShadow dx="8" dy="14" stdDeviation="12" floodColor="#000" floodOpacity="0.25" />
			</filter>
		</defs>
		<circle cx={r * 1.3} cy={r * 1.3} r={r} fill={`url(#${uid}-sp)`} filter={`url(#${uid}-sh)`} />
	</svg>
);

/** Four-point star, violet → lilac, soft shadow (corner decoration). */
export const Star4: React.FC<{uid: string; size: number; dark?: boolean; rot?: number}> = ({uid, size, dark, rot = 0}) => {
	const s = 100;
	const d = `M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0 Z`;
	return (
		<svg viewBox={`-10 -10 ${s + 20} ${s + 20}`} width={size} height={size} style={{overflow: 'visible', transform: `rotate(${rot}deg)`}}>
			<defs>
				<linearGradient id={`${uid}-st`} x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stopColor={dark ? '#7A2D8A' : C.lilac} />
					<stop offset="1" stopColor={dark ? '#2A0B3A' : C.violet} />
				</linearGradient>
				<filter id={`${uid}-ssh`} x="-40%" y="-40%" width="180%" height="180%">
					<feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#000" floodOpacity="0.28" />
				</filter>
			</defs>
			<path d={d} fill={`url(#${uid}-st)`} filter={`url(#${uid}-ssh)`} />
		</svg>
	);
};

/** Booking calendar card: a slot is booked (indigo), then knocked out with an X on `xAt`. */
export const CalendarNoShow: React.FC<ObjProps> = ({t, at, uid}) => {
	const book = easeOut((t - (at.bookAt ?? 0.5)) / 0.25);
	const x = easeOut((t - (at.xAt ?? 1.5)) / 0.22);
	const cells: React.ReactNode[] = [];
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 4; c++) {
			const cx = 128 + c * 115;
			const cy = 268 + r * 100;
			const hit = r === 1 && c === 2;
			const filled = (r === 0 && c !== 1) || (r === 2 && c < 2) || (r === 1 && c === 0);
			cells.push(
				<g key={`${r}${c}`}>
					<rect x={cx - 44} y={cy - 36} width={88} height={72} rx={18} fill={filled ? `url(#${uid}-cell)` : '#EDEDF2'} />
					{hit && (
						<g transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * book})`} opacity={book}>
							<rect x={-44} y={-36} width={88} height={72} rx={18} fill={x > 0.5 ? C.redOrange : C.indigo} />
							<g stroke={C.white} strokeWidth={10} strokeLinecap="round" opacity={x}>
								<line x1={-18 * x} y1={-18 * x} x2={18 * x} y2={18 * x} />
								<line x1={18 * x} y1={-18 * x} x2={-18 * x} y2={18 * x} />
							</g>
						</g>
					)}
				</g>,
			);
		}
	return (
		<svg viewBox="0 0 600 600" width="100%" height="100%" style={{overflow: 'visible'}}>
			<Defs uid={uid} grads={{cell: ['#8F86E8', C.indigo], top: ['#5B47F0', C.indigo]}} />
			<g filter={`url(#${uid}-sh)`}>
				<rect x={40} y={110} width={520} height={440} rx={44} fill={C.white} />
				<path d="M40 154 a44 44 0 0 1 44 -44 h432 a44 44 0 0 1 44 44 v42 h-520 Z" fill={`url(#${uid}-top)`} />
				<rect x={150} y={78} width={26} height={70} rx={13} fill={C.ink} />
				<rect x={424} y={78} width={26} height={70} rx={13} fill={C.ink} />
			</g>
			{cells}
		</svg>
	);
};

/** Glossy bell that swings and rings on `ringAt` (rings = arcs that burst out). */
export const Bell: React.FC<ObjProps> = ({t, at, uid}) => {
	const ring = t - (at.ringAt ?? 1);
	const swing = ring > 0 ? Math.sin(ring * 22) * 14 * Math.exp(-ring * 3.2) : 0;
	const burst = ring > 0 ? easeOut(ring / 0.5) : 0;
	return (
		<svg viewBox="0 0 600 600" width="100%" height="100%" style={{overflow: 'visible'}}>
			<Defs uid={uid} grads={{bell: ['#FFD98A', C.amber], clap: [C.redOrange, '#9E2A16']}} />
			<g opacity={1 - burst * 0.6} fill="none" stroke={C.amber} strokeWidth={14} strokeLinecap="round">
				{[0, 1].map((k) => {
					const r = 230 + k * 60 + burst * 30;
					return (
						<g key={k} opacity={burst > 0 ? 1 : 0}>
							<path d={`M ${300 - r * 0.78} ${300 - r * 0.32} A ${r} ${r} 0 0 1 ${300 - r * 0.42} ${300 - r * 0.72}`} />
							<path d={`M ${300 + r * 0.78} ${300 - r * 0.32} A ${r} ${r} 0 0 0 ${300 + r * 0.42} ${300 - r * 0.72}`} />
						</g>
					);
				})}
			</g>
			<g transform={`rotate(${swing} 300 120)`} filter={`url(#${uid}-sh)`}>
				<circle cx={300} cy={118} r={26} fill={C.amber} />
				<path d="M300 132 C200 132 172 220 172 300 C172 380 150 410 118 440 L482 440 C450 410 428 380 428 300 C428 220 400 132 300 132 Z" fill={`url(#${uid}-bell)`} />
				<rect x={100} y={430} width={400} height={44} rx={22} fill="#E08A1E" />
				<circle cx={300 + swing * 2.2} cy={500} r={40} fill={`url(#${uid}-clap)`} />
				<ellipse cx={250} cy={230} rx={34} ry={70} fill="#fff" opacity={0.35} />
			</g>
		</svg>
	);
};

/** Phone with a reminder bubble that pops on `bubbleAt`. */
export const PhoneReminder: React.FC<ObjProps> = ({t, at, uid}) => {
	const b = popScale(interpolate(t, [at.bubbleAt ?? 1, (at.bubbleAt ?? 1) + 0.4], [0, 1], clamp));
	return (
		<svg viewBox="0 0 600 600" width="100%" height="100%" style={{overflow: 'visible'}}>
			<Defs uid={uid} grads={{body: ['#3A3D46', '#0E0F12'], bub: ['#5BE08F', C.green], scr: ['#F7F7FA', '#E4E4EC']}} />
			<g filter={`url(#${uid}-sh)`}>
				<rect x={150} y={40} width={300} height={540} rx={56} fill={`url(#${uid}-body)`} />
				<rect x={168} y={60} width={264} height={500} rx={42} fill={`url(#${uid}-scr)`} />
				<rect x={262} y={74} width={76} height={16} rx={8} fill="#0E0F12" />
				{[0, 1, 2].map((k) => (
					<rect key={k} x={196} y={330 + k * 62} width={k === 1 ? 160 : 208} height={36} rx={18} fill="#D6D6E2" />
				))}
			</g>
			<g transform={`translate(330 210) scale(${b}) translate(-330 -210)`} filter={`url(#${uid}-sh)`}>
				<path d="M120 140 h360 a50 50 0 0 1 50 50 v60 a50 50 0 0 1 -50 50 h-300 l-46 40 l6 -40 h-20 a50 50 0 0 1 -50 -50 v-60 a50 50 0 0 1 50 -50 Z" fill={`url(#${uid}-bub)`} />
				<g transform="translate(190 220)">
					<path d="M0 -30 C-22 -30 -30 -12 -30 6 C-30 20 -36 26 -42 32 L42 32 C36 26 30 20 30 6 C30 -12 22 -30 0 -30 Z" fill={C.white} />
					<circle cx={0} cy={42} r={9} fill={C.white} />
				</g>
				<rect x={252} y={196} width={190} height={20} rx={10} fill={C.white} opacity={0.9} />
				<rect x={252} y={232} width={130} height={20} rx={10} fill={C.white} opacity={0.7} />
			</g>
		</svg>
	);
};

import * as M from './more';
import {IconObject} from './icon';
export const OBJECTS: Record<string, React.FC<ObjProps>> = {
	calendarNoShow: CalendarNoShow,
	bell: Bell,
	phoneReminder: PhoneReminder,
	megaphone: M.Megaphone,
	chair: M.Chair,
	chairFilled: (p) => <M.Chair {...p} filled />,
	stars: M.Stars,
	barChart: M.BarChart,
	barChartFull: (p) => <M.BarChart {...p} full />,
	patients: M.Patients,
	browserLogo: M.BrowserLogo,
	browserSlots: M.BrowserSlots,
	newBooking: (p) => <M.BrowserSlots {...p} book />,
	calendarGaps: M.CalendarGaps,
	phoneTap: M.PhoneTap,
	deskPhone: M.DeskPhone,
	target: M.Target,
	moon: M.Moon,
	comment: M.Comment,
	planePhone: M.PlanePhone,
	share: M.Share,
	/** an Icons8 icon (only for subjects not drawn above; style.md §6) */
	icon: IconObject,
};
