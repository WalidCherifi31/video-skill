// More hero objects for the motion phase (style.md §6). Same rules: 600 box, glossy gradient,
// soft drop shadow, one action on its word (`at.*`, seconds since the scene start).
import React from 'react';
import {interpolate} from 'remotion';
import {C} from '../tokens';
import type {ObjProps} from './index';
import {Star4, popScale} from './index';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const eo = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const prog = (t: number, at: number | undefined, dur: number, dflt = 1) => eo((t - (at ?? dflt)) / dur);

const Shadow: React.FC<{uid: string; grads?: Record<string, [string, string]>}> = ({uid, grads = {}}) => (
	<defs>
		<filter id={`${uid}-sh`} x="-30%" y="-30%" width="160%" height="160%">
			<feDropShadow dx="10" dy="16" stdDeviation="14" floodColor="#000" floodOpacity="0.22" />
		</filter>
		<filter id={`${uid}-glow`} x="-60%" y="-60%" width="220%" height="220%">
			<feGaussianBlur stdDeviation="14" />
		</filter>
		{Object.entries(grads).map(([k, [a, b]]) => (
			<linearGradient key={k} id={`${uid}-${k}`} x1="0" y1="0" x2="0.35" y2="1">
				<stop offset="0" stopColor={a} />
				<stop offset="1" stopColor={b} />
			</linearGradient>
		))}
	</defs>
);
const Box: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg viewBox="0 0 600 600" width="100%" height="100%" style={{overflow: 'visible'}}>
		{children}
	</svg>
);
const g = (uid: string, k: string) => `url(#${uid}-${k})`;

/** Megaphone, struck by a red slash on `slashAt`. */
export const Megaphone: React.FC<ObjProps> = ({t, at, uid}) => {
	const s = prog(t, at.slashAt, 0.25);
	return (
		<Box>
			<Shadow uid={uid} grads={{cone: ['#7D6BFF', C.indigo], bell: ['#B8AEFF', '#5B47F0']}} />
			<g filter={`url(#${uid}-sh)`}>
				<path d="M150 250 L410 130 L410 470 L150 350 Z" fill={g(uid, 'cone')} />
				<ellipse cx={410} cy={300} rx={50} ry={170} fill={g(uid, 'bell')} />
				<rect x={90} y={240} width={80} height={120} rx={26} fill={C.ink} />
				<path d="M190 350 L230 470 L280 455 L250 368 Z" fill={C.ink} />
			</g>
			<line x1={110} y1={110} x2={110 + 400 * s} y2={110 + 400 * s} stroke={C.redOrange} strokeWidth={34} strokeLinecap="round" opacity={s > 0 ? 1 : 0} />
		</Box>
	);
};

/** Dental chair: empty, or filled by a patient on `sitAt`. */
export const Chair: React.FC<ObjProps & {filled?: boolean}> = ({t, at, uid, filled}) => {
	const sit = filled ? prog(t, at.sitAt, 0.3) : 0;
	return (
		<Box>
			<Shadow uid={uid} grads={{seat: ['#7EE0E4', C.teal], base: ['#5A5E6A', '#22252C']}} />
			<g filter={`url(#${uid}-sh)`}>
				<rect x={270} y={430} width={60} height={90} rx={14} fill={g(uid, 'base')} />
				<rect x={180} y={510} width={240} height={40} rx={20} fill={g(uid, 'base')} />
				<path d="M120 300 Q130 250 180 250 L420 250 Q470 250 470 300 L470 330 Q470 380 420 380 L180 380 Q120 380 120 330 Z" fill={g(uid, 'seat')} />
				<path d="M420 260 L500 90 Q512 62 540 74 Q566 88 556 116 L480 300 Z" fill={g(uid, 'seat')} />
				<rect x={110} y={330} width={110} height={40} rx={20} fill={C.teal} transform="rotate(28 110 330)" />
				<path d="M330 180 Q330 120 400 110 L440 110" fill="none" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
				<circle cx={448} cy={112} r={26} fill={C.amber} />
			</g>
			{filled && (
				<g opacity={sit} transform={`translate(0 ${(1 - sit) * -40})`} filter={`url(#${uid}-sh)`}>
					<circle cx={470} cy={140} r={44} fill={C.indigo} />
					<rect x={240} y={196} width={250} height={80} rx={40} fill={C.indigo} transform="rotate(-8 360 236)" />
				</g>
			)}
		</Box>
	);
};

/** Two four-point stars spinning in (the "obvious answer" moment). */
export const Stars: React.FC<ObjProps> = ({t, uid}) => (
	<div style={{position: 'relative', width: '100%', height: '100%'}}>
		<div style={{position: 'absolute', left: '8%', top: '10%', transform: `rotate(${t * 40}deg)`}}>
			<Star4 uid={`${uid}a`} size={360} rot={0} />
		</div>
		<div style={{position: 'absolute', right: '4%', bottom: '6%', transform: `scale(${popScale(interpolate(t, [0.3, 0.7], [0, 1], clamp))}) rotate(${-t * 30}deg)`}}>
			<Star4 uid={`${uid}b`} size={220} dark rot={0} />
		</div>
	</div>
);

/** Gradient bar chart: bars rise one by one on `growAt`, the trend line draws over them. */
export const BarChart: React.FC<ObjProps & {full?: boolean}> = ({t, at, uid, full}) => {
	const bars = [
		{x: 90, h: full ? 300 : 150, k: 'b1'},
		{x: 210, h: full ? 360 : 260, k: 'b2'},
		{x: 330, h: full ? 400 : 190, k: 'b3'},
		{x: 450, h: full ? 440 : 330, k: 'b4'},
	];
	const g0 = at.growAt ?? 0.4;
	const line = prog(t, g0 + 0.35, 0.6);
	const pts = bars.map((b) => `${b.x + 45},${540 - b.h - 60}`).join(' ');
	return (
		<Box>
			<Shadow uid={uid} grads={{b1: ['#8BE3E6', C.teal], b2: ['#A897FF', '#4A32C8'], b3: ['#F4A3C4', C.pink], b4: [C.amber, C.redOrange]}} />
			<g filter={`url(#${uid}-sh)`}>
				{bars.map((b, i) => {
					const p = prog(t, g0 + i * 0.12, 0.45);
					return <rect key={i} x={b.x} y={540 - b.h * p} width={90} height={b.h * p} rx={8} fill={g(uid, b.k)} />;
				})}
			</g>
			<polyline points={pts} fill="none" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - line} />
			<circle cx={bars[3].x + 45} cy={540 - bars[3].h - 60} r={12} fill={C.ink} opacity={line > 0.95 ? 1 : 0} />
		</Box>
	);
};

const Person: React.FC<{x: number; y: number; s: number; fill: string}> = ({x, y, s, fill}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={0} cy={-120} r={46} fill={fill} />
		<path d="M-70 60 L-70 -20 Q-70 -60 -30 -60 L30 -60 Q70 -60 70 -20 L70 60 Z" fill={fill} />
	</g>
);

/** A row of glossy patient tokens (plenty of patients). */
export const Patients: React.FC<ObjProps> = ({t, uid}) => (
	<Box>
		<Shadow uid={uid} grads={{p: ['#9B8CFF', C.indigo], q: ['#FFC98A', C.amber]}} />
		<g filter={`url(#${uid}-sh)`}>
			{[0, 1, 2, 3, 4].map((i) => {
				const p = popScale(interpolate(t, [0.1 + i * 0.08, 0.5 + i * 0.08], [0, 1], clamp));
				const x = 90 + i * 105;
				return (
					<g key={i} transform={`translate(${x} 420) scale(${p}) translate(${-x} -420)`}>
						<Person x={x} y={420} s={0.8} fill={g(uid, i % 2 ? 'q' : 'p')} />
					</g>
				);
			})}
		</g>
	</Box>
);

const Browser: React.FC<{uid: string; children?: React.ReactNode}> = ({uid, children}) => (
	<>
		<g filter={`url(#${uid}-sh)`}>
			<rect x={40} y={90} width={520} height={420} rx={36} fill={C.white} />
			<path d="M40 126 a36 36 0 0 1 36 -36 h448 a36 36 0 0 1 36 36 v38 h-520 Z" fill={g(uid, 'bar')} />
			{[0, 1, 2].map((i) => <circle key={i} cx={80 + i * 32} cy={128} r={10} fill={C.white} opacity={0.8} />)}
			<rect x={200} y={116} width={300} height={24} rx={12} fill={C.white} opacity={0.35} />
		</g>
		{children}
	</>
);

/** Browser window: the clinic's mark draws itself on `logoAt`. */
export const BrowserLogo: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const d = prog(t, at.logoAt, 0.7);
	const Mark = brand?.Mark;
	return (
		<Box>
			<Shadow uid={uid} grads={{bar: ['#5B47F0', C.indigo]}} />
			<Browser uid={uid}>
				<g transform="translate(220 200) scale(0.8)">{Mark ? <Mark color={C.indigo} draw={d} strokeWidth={14} /> : <circle cx={100} cy={100} r={80 * d} fill={C.indigo} />}</g>
				<rect x={160} y={400} width={280} height={56} rx={28} fill={C.lime} opacity={d} />
			</Browser>
		</Box>
	);
};

const SLOTS = (uid: string, filledMask: boolean[], glow: number, extra?: (i: number, x: number, y: number) => React.ReactNode) =>
	Array.from({length: 12}, (_, i) => {
		const r = Math.floor(i / 4);
		const c = i % 4;
		const x = 128 + c * 115;
		const y = 268 + r * 100;
		const filled = filledMask[i];
		return (
			<g key={i}>
				{!filled && glow > 0 && <rect x={x - 54} y={y - 46} width={108} height={92} rx={24} fill={C.lime} opacity={glow * 0.9} filter={`url(#${uid}-glow)`} />}
				<rect x={x - 44} y={y - 36} width={88} height={72} rx={18} fill={filled ? g(uid, 'cell') : glow > 0 ? `rgba(213,254,122,${0.35 + 0.65 * glow})` : '#EDEDF2'} />
				{extra?.(i, x, y)}
			</g>
		);
	});
const MASK = [true, false, true, true, true, true, false, true, false, true, true, false];

/** Calendar card: the empty slots light up in lime on `glowAt`. */
export const CalendarGaps: React.FC<ObjProps> = ({t, at, uid}) => {
	const glow = prog(t, at.glowAt, 0.3);
	return (
		<Box>
			<Shadow uid={uid} grads={{cell: ['#8F86E8', C.indigo], top: ['#5B47F0', C.indigo]}} />
			<g filter={`url(#${uid}-sh)`}>
				<rect x={40} y={110} width={520} height={440} rx={44} fill={C.white} />
				<path d="M40 154 a44 44 0 0 1 44 -44 h432 a44 44 0 0 1 44 44 v42 h-520 Z" fill={g(uid, 'top')} />
				<rect x={150} y={78} width={26} height={70} rx={13} fill={C.ink} />
				<rect x={424} y={78} width={26} height={70} rx={13} fill={C.ink} />
			</g>
			{SLOTS(uid, MASK, glow)}
		</Box>
	);
};

/** Browser with the slot board: the same gaps glow on `glowAt`; `fillAt` books one (new patient). */
export const BrowserSlots: React.FC<ObjProps & {book?: boolean}> = ({t, at, uid, book}) => {
	const glow = book ? 1 : prog(t, at.glowAt, 0.3);
	const fill = book ? prog(t, at.fillAt, 0.3) : 0;
	const mask = MASK.slice();
	return (
		<Box>
			<Shadow uid={uid} grads={{bar: ['#5B47F0', C.indigo], cell: ['#8F86E8', C.indigo], tok: [C.amber, C.redOrange]}} />
			<Browser uid={uid}>
				<g transform="translate(0 30) scale(1 0.88)">
					{SLOTS(uid, mask, glow, (i, x, y) =>
						book && i === 6 ? (
							<g transform={`translate(${x} ${y}) scale(${0.4 + 0.6 * fill})`} opacity={fill}>
								<rect x={-44} y={-36} width={88} height={72} rx={18} fill={g(uid, 'tok')} />
								<path d="M-14 0 l10 10 l20 -22" fill="none" stroke={C.white} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
							</g>
						) : null,
					)}
				</g>
			</Browser>
			{book && (
				<g transform={`translate(${500 - 140 * fill} ${470 - 120 * fill})`} opacity={1 - fill} filter={`url(#${uid}-sh)`}>
					<Person x={0} y={0} s={0.5} fill={C.amber} />
				</g>
			)}
		</Box>
	);
};

/** Phone with slots: a finger taps one on `tapAt`. */
export const PhoneTap: React.FC<ObjProps> = ({t, at, uid}) => {
	const tap = at.tapAt ?? 1;
	const down = t > tap - 0.25 && t < tap + 0.12;
	const done = prog(t, tap, 0.25);
	const ring = t > tap ? eo((t - tap) / 0.45) : 0;
	return (
		<Box>
			<Shadow uid={uid} grads={{body: ['#3A3D46', '#0E0F12'], scr: ['#F7F7FA', '#E4E4EC']}} />
			<g filter={`url(#${uid}-sh)`}>
				<rect x={150} y={40} width={300} height={540} rx={56} fill={g(uid, 'body')} />
				<rect x={168} y={60} width={264} height={500} rx={42} fill={g(uid, 'scr')} />
				<rect x={262} y={74} width={76} height={16} rx={8} fill="#0E0F12" />
			</g>
			{[0, 1, 2, 3].map((k) => (
				<rect key={k} x={196} y={150 + k * 92} width={208} height={64} rx={20} fill={k === 2 ? (done > 0.5 ? C.green : C.lime) : '#D6D6E2'} />
			))}
			<circle cx={300} cy={366} r={40 + ring * 60} fill="none" stroke={C.green} strokeWidth={6} opacity={ring > 0 ? 1 - ring : 0} />
			<g transform={`translate(${330 + (down ? 0 : 60)} ${390 + (down ? 0 : 70)})`} filter={`url(#${uid}-sh)`}>
				<ellipse cx={0} cy={0} rx={30} ry={38} fill="#F0C9A8" />
				<rect x={-30} y={0} width={60} height={160} rx={30} fill="#F0C9A8" />
			</g>
		</Box>
	);
};

/** Reception desk phone, slashed on `slashAt` (nobody has to call). */
export const DeskPhone: React.FC<ObjProps> = ({t, at, uid}) => {
	const s = prog(t, at.slashAt, 0.25);
	const shake = s < 0.01 ? Math.sin(t * 60) * 4 : 0;
	return (
		<Box>
			<Shadow uid={uid} grads={{body: ['#FF8C75', C.redOrange], hand: ['#3A3D46', '#0E0F12']}} />
			<g filter={`url(#${uid}-sh)`} transform={`rotate(${shake} 300 360)`}>
				<path d="M120 470 L170 300 Q180 270 210 270 L390 270 Q420 270 430 300 L480 470 Q486 500 456 500 L144 500 Q114 500 120 470 Z" fill={g(uid, 'body')} />
				<path d="M110 230 Q110 150 200 150 L400 150 Q490 150 490 230 L490 250 Q490 270 470 270 L410 270 Q395 270 395 250 L395 220 L205 220 L205 250 Q205 270 190 270 L130 270 Q110 270 110 250 Z" fill={g(uid, 'hand')} />
				{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={250 + c * 50} cy={330 + r * 48} r={14} fill={C.white} opacity={0.85} />))}
			</g>
			<line x1={100} y1={100} x2={100 + 400 * s} y2={100 + 400 * s} stroke={C.ink} strokeWidth={34} strokeLinecap="round" opacity={s > 0 ? 1 : 0} />
		</Box>
	);
};

/** Target: a dart flies in and lands on `hitAt`. */
export const Target: React.FC<ObjProps> = ({t, at, uid}) => {
	const hit = at.hitAt ?? 1;
	const fly = eo(interpolate(t, [hit - 0.35, hit], [0, 1], clamp));
	const wob = t > hit ? Math.sin((t - hit) * 40) * 6 * Math.exp(-(t - hit) * 6) : 0;
	return (
		<Box>
			<Shadow uid={uid} />
			<g filter={`url(#${uid}-sh)`} transform="translate(270 300) scale(0.78 1) translate(-270 -300)">
				{[220, 170, 120, 70].map((r, i) => <circle key={r} cx={270} cy={300} r={r} fill={i % 2 ? C.white : C.red} />)}
			</g>
			<g transform={`translate(${270 + (1 - fly) * 420} ${300 - (1 - fly) * 40}) rotate(${wob})`} opacity={t > hit - 0.4 ? 1 : 0}>
				<line x1={0} y1={0} x2={230} y2={0} stroke="#C9A27A" strokeWidth={8} strokeLinecap="round" />
				<path d="M200 0 l40 -24 l20 0 l-16 24 l16 24 l-20 0 Z" fill={C.ink} />
				<path d="M0 0 l24 -8 l0 16 Z" fill={C.ink} />
			</g>
		</Box>
	);
};

/** Crescent moon with a star (even at midnight). */
export const Moon: React.FC<ObjProps> = ({t, uid}) => (
	<div style={{position: 'relative', width: '100%', height: '100%'}}>
		<Box>
			<Shadow uid={uid} grads={{m: ['#FFE08A', C.amber]}} />
			<path d="M360 90 A210 210 0 1 0 500 430 A170 170 0 1 1 360 90 Z" fill={g(uid, 'm')} filter={`url(#${uid}-sh)`} transform={`rotate(${Math.sin(t * 1.4) * 3} 300 300)`} />
		</Box>
		<div style={{position: 'absolute', right: '6%', top: '4%', transform: `scale(${popScale(interpolate(t, [0.4, 0.8], [0, 1], clamp))}) rotate(${t * 25}deg)`}}>
			<Star4 uid={`${uid}s`} size={170} rot={0} />
		</div>
	</div>
);

/** Comment bubble: three dots, then a check when the word is typed (`typeAt`). */
export const Comment: React.FC<ObjProps> = ({t, at, uid}) => {
	const d = prog(t, at.typeAt, 0.4);
	return (
		<Box>
			<Shadow uid={uid} grads={{b: ['#5B47F0', C.indigo]}} />
			<g filter={`url(#${uid}-sh)`}>
				<path d="M100 150 h400 a60 60 0 0 1 60 60 v140 a60 60 0 0 1 -60 60 h-260 l-80 70 l10 -70 h-70 a60 60 0 0 1 -60 -60 v-140 a60 60 0 0 1 60 -60 Z" fill={g(uid, 'b')} />
			</g>
			{[0, 1, 2].map((i) => (
				<circle key={i} cx={230 + i * 70} cy={280} r={22} fill={C.white} opacity={(1 - d) * (0.5 + 0.5 * Math.abs(Math.sin(t * 5 + i)))} />
			))}
			<path d="M250 285 l36 36 l70 -80" fill="none" stroke={C.lime} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
		</Box>
	);
};

/** Paper plane flies into the phone on `arriveAt`. */
export const PlanePhone: React.FC<ObjProps> = ({t, at, uid}) => {
	const a = at.arriveAt ?? 1;
	const f = eo(interpolate(t, [a - 0.5, a], [0, 1], clamp));
	const done = prog(t, a, 0.3);
	return (
		<Box>
			<Shadow uid={uid} grads={{body: ['#3A3D46', '#0E0F12'], scr: ['#F7F7FA', '#E4E4EC'], pl: ['#FFFFFF', '#C9C9D6']}} />
			<g filter={`url(#${uid}-sh)`}>
				<rect x={250} y={60} width={280} height={500} rx={52} fill={g(uid, 'body')} />
				<rect x={266} y={78} width={248} height={464} rx={40} fill={g(uid, 'scr')} />
				<rect x={290} y={200} width={200} height={140} rx={24} fill={C.green} opacity={done} />
				<path d="M350 270 l26 26 l52 -58" fill="none" stroke={C.white} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={done} />
			</g>
			<g transform={`translate(${60 + 300 * f} ${420 - 160 * f}) scale(${1 - 0.6 * f}) rotate(-18)`} opacity={1 - done} filter={`url(#${uid}-sh)`}>
				<path d="M0 0 L190 -70 L60 40 Z" fill={g(uid, 'pl')} />
				<path d="M60 40 L190 -70 L90 80 Z" fill="#A9A9BA" />
			</g>
		</Box>
	);
};

/** Share: the lime sphere sends three arrows out to three clinic tiles (`clinicsAt`). */
export const Share: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const go = prog(t, at.shareAt, 0.4, 0.2);
	const tiles = at.clinicsAt ?? 1.4;
	const Mark = brand?.Mark;
	const pts = [
		[120, 140],
		[480, 140],
		[300, 520],
	];
	return (
		<Box>
			<defs>
				<radialGradient id={`${uid}-sp`} cx="0.36" cy="0.3" r="0.75">
					<stop offset="0" stopColor="#F4FFD6" />
					<stop offset="0.35" stopColor={C.lime} />
					<stop offset="1" stopColor="#7FAE2A" />
				</radialGradient>
			</defs>
			<Shadow uid={uid} grads={{tile: ['#5B47F0', C.indigo]}} />
			{pts.map(([x, y], i) => (
				<line key={i} x1={300} y1={320} x2={300 + (x - 300) * go * 0.72} y2={320 + (y - 320) * go * 0.72} stroke={C.ink} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
			))}
			{pts.map(([x, y], i) => {
				const p = popScale(interpolate(t, [tiles + i * 0.1, tiles + i * 0.1 + 0.4], [0, 1], clamp));
				return (
					<g key={i} transform={`translate(${x} ${y}) scale(${p})`} filter={`url(#${uid}-sh)`}>
						<rect x={-70} y={-70} width={140} height={140} rx={30} fill={g(uid, 'tile')} />
						{Mark && <g transform="translate(-52 -52) scale(0.52)"><Mark color={C.white} strokeWidth={16} /></g>}
					</g>
				);
			})}
			<circle cx={300} cy={320} r={78} fill={`url(#${uid}-sp)`} filter={`url(#${uid}-sh)`} />
		</Box>
	);
};
