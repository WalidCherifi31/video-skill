// Story pictograms (refactor R1): one illustration per spoken idea, so a muted viewer
// follows the story from the pictures alone (style.md §6). Generic names: any script
// can reuse them. Video words and timings stay in the film's data (params, seconds
// since the card's cut, set on the words that name the action).
import React from 'react';
import {interpolate} from 'remotion';
import {Bar, Capsule, Disc, Ring} from '../primitives';
import {easeOutExpo} from '../Type';
import {mix} from '../tokens';
import type {PictoProps} from './index';
import {DentalChair} from './index';
import {Figure, Megaphone, PhoneBody} from './more';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ramp = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {...clamp, easing: easeOutExpo});
const num = (p: PictoProps, k: string, d: number) => (typeof p.params?.[k] === 'number' ? (p.params[k] as number) : d);

/** Crossing X drawn from the centre, with a light under-stroke so it reads on any part. */
const Cross: React.FC<{cx: number; cy: number; r: number; p: number; c: string; under: string; w?: number}> = ({cx, cy, r, p, c, under, w = 30}) => {
	if (p <= 0) return null;
	const d = r * p;
	return (
		<g>
			{[under, c].map((col, i) => (
				<g key={i}>
					<Bar x1={cx - d} y1={cy - d} x2={cx + d} y2={cy + d} w={i ? w : w + 22} c={col} />
					<Bar x1={cx + d} y1={cy - d} x2={cx - d} y2={cy + d} w={i ? w : w + 22} c={col} />
				</g>
			))}
		</g>
	);
};

/** Coin: accent disc with an inner ring. */
const Coin: React.FC<{cx: number; cy: number; r: number; accent: string; inner: string; o?: number}> = ({cx, cy, r, accent, inner, o}) => (
	<g opacity={o}>
		<Disc cx={cx} cy={cy} r={r} c={accent} />
		<Ring cx={cx} cy={cy} r={r * 0.62} w={r * 0.16} c={inner} />
	</g>
);

/** Generic tooth glyph centred on (0,0), about 100 px tall. */
const Tooth: React.FC<{c: string}> = ({c}) => (
	<path fill={c} d="M -40 -38 Q -40 -62 -14 -56 Q 0 -50 14 -56 Q 40 -62 40 -38 Q 40 0 26 38 Q 18 56 10 30 Q 5 14 0 14 Q -5 14 -10 30 Q -18 56 -26 38 Q -40 0 -40 -38 Z" />
);

// ---------------------------------------------------------------------------

/** Money leaving: an open wallet, coins drop out and away, a down arrow beside. param lossAt. */
export const CoinsLost: React.FC<PictoProps> = (p) => {
	const at = num(p, 'lossAt', 0.25);
	const {theme} = p;
	return (
		<>
			{/* down arrow */}
			{(() => {
				const a = ramp(p.t, at + 0.2, at + 0.6);
				return (
					<g opacity={a} transform={`translate(0 ${(1 - a) * -40})`}>
						<Bar x1={520} y1={170} x2={520} y2={400} w={34} c={theme.gore} />
						<Bar x1={520} y1={410} x2={470} y2={350} w={34} c={theme.gore} />
						<Bar x1={520} y1={410} x2={570} y2={350} w={34} c={theme.gore} />
					</g>
				);
			})()}
			{/* coins falling out of the wallet */}
			{[0, 1, 2].map((i) => {
				const k = interpolate(p.t, [at + i * 0.16, at + i * 0.16 + 0.55], [0, 1], {...clamp, easing: (x) => x * x});
				const y = 300 + k * 230;
				const x = 210 + i * 80 + k * (i - 1) * 40;
				return <Coin key={i} cx={x} cy={y} r={44} accent={theme.accent} inner={theme.type} o={k > 0 ? 1 - k * 0.45 : 0} />;
			})}
			{/* wallet */}
			<Capsule x={80} y={120} w={360} h={230} rx={44} c={theme.type} />
			<Capsule x={260} y={180} w={200} h={110} rx={34} c={theme.gore} />
			<Disc cx={380} cy={235} r={18} c={theme.paper} />
			<Capsule x={110} y={330} w={300} h={22} rx={11} c={theme.bg} />
			{/* floor */}
			<Bar x1={90} y1={575} x2={440} y2={575} w={14} c={theme.type} o={0.35} />
		</>
	);
};

/** The obvious answer, ruled out: a thought bubble holding an icon (megaphone), then an X. param crossAt. */
export const ThoughtCrossed: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'crossAt', 1.0);
	const x = ramp(p.t, at, at + 0.28);
	const pop = ramp(p.t, 0.1, 0.5);
	return (
		<>
			{/* thinker: head and shoulders, bottom left */}
			<Disc cx={130} cy={470} r={52} c={theme.type} />
			<Capsule x={60} y={530} w={140} h={90} rx={45} c={theme.type} />
			{/* trail of thought */}
			<Disc cx={196} cy={392} r={18 * pop} c={theme.disc} />
			<Disc cx={232} cy={350} r={28 * pop} c={theme.disc} />
			<g transform={`translate(340 210) scale(${pop}) translate(-340 -210)`}>
				<Capsule x={150} y={60} w={400} h={290} rx={145} c={theme.disc} />
				<Megaphone x={350} y={205} s={0.9} c={theme.type} c2={theme.gore} />
				<Cross cx={350} cy={205} r={120} p={x} c={theme.type} under={theme.disc} w={34} />
			</g>
		</>
	);
};

/** More ads to get more patients: megaphones multiply (multiplyAt), then a crowd walks in (crowdAt). */
export const AdsCrowd: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'multiplyAt', 1.2);
	const crowdAt = num(p, 'crowdAt', 3.1);
	const far = mix(theme.type, theme.bg, 0.45);
	return (
		<>
			{[0, 1, 2].flatMap((r) =>
				[0, 1, 2].map((c) => {
					const i = r * 3 + c;
					const first = i === 4;
					const k = first ? ramp(p.t, 0.1, 0.4) : ramp(p.t, at + i * 0.07, at + i * 0.07 + 0.25);
					return (
						<g key={i} opacity={k > 0 ? 1 : 0}>
							<Megaphone x={130 + c * 170 + (1 - k) * (r % 2 ? 120 : -120)} y={70 + r * 120} s={0.42} c={theme.type} c2={theme.gore} />
						</g>
					);
				}),
			)}
			{[0, 1, 2, 3, 4].map((i) => {
				const k = ramp(p.t, crowdAt + i * 0.08, crowdAt + i * 0.08 + 0.4);
				return (
					<g key={i} opacity={k} transform={`translate(${(1 - k) * 140} 0)`}>
						<Figure x={100 + i * 100} y={470} s={0.42} c={i % 2 ? far : theme.type} far={far} />
					</g>
				);
			})}
		</>
	);
};

/** Plenty already: a crowd of patients, a tick badge lands (checkAt). */
export const CrowdCheck: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'checkAt', 1.4);
	const c = ramp(p.t, at, at + 0.3);
	const far = mix(theme.type, theme.bg, 0.45);
	return (
		<>
			{[0, 1, 2, 3, 4].map((i) => (
				<Figure key={`b${i}`} x={110 + i * 95} y={280} s={0.5} c={far} far={far} />
			))}
			{[0, 1, 2, 3].map((i) => (
				<Figure key={`f${i}`} x={158 + i * 95} y={360} s={0.56} c={theme.type} far={far} />
			))}
			<Bar x1={70} y1={505} x2={530} y2={505} w={16} c={theme.type} o={0.35} />
			<g transform={`translate(480 110) scale(${c}) translate(-480 -110)`}>
				<Disc cx={480} cy={110} r={78} c={theme.accent} />
				<path d="M 442 112 L 470 140 L 522 84" fill="none" stroke={theme.type} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			</g>
		</>
	);
};

/** Something nobody says: a speech bubble whose content is locked (lockAt), a figure hushing. */
export const Secret: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'lockAt', 0.9);
	const pop = ramp(p.t, 0.05, 0.45);
	const lock = ramp(p.t, at, at + 0.25);
	return (
		<>
			{/* figure, finger to lips */}
			<Figure x={130} y={330} s={0.85} c={theme.type} far={mix(theme.type, theme.bg, 0.45)} />
			<Bar x1={142} y1={360} x2={178} y2={300} w={26} c={theme.type} />
			<Bar x1={178} y1={300} x2={168} y2={262} w={18} c={theme.paper} />
			{/* bubble */}
			<g transform={`translate(390 220) scale(${pop}) translate(-390 -220)`}>
				<Capsule x={220} y={90} w={340} h={250} rx={125} c={theme.disc} />
				<path d="M 268 300 L 320 320 L 230 380 Z" fill={theme.disc} />
				{/* padlock: the shackle drops shut */}
				<path d={`M 355 ${222 - 30 * (1 - lock)} L 355 ${190 - 30 * (1 - lock)} A 35 35 0 0 1 425 ${190 - 30 * (1 - lock)} L 425 ${210 - 30 * (1 - lock)}`}
					fill="none" stroke={theme.type} strokeWidth={22} strokeLinecap="round" />
				<Capsule x={330} y={210} w={120} h={100} rx={22} c={theme.type} />
				<Disc cx={390} cy={250} r={14} c={theme.paper} />
				<Bar x1={390} y1={254} x2={390} y2={282} w={12} c={theme.paper} />
			</g>
		</>
	);
};

/** Nobody at the counter needs to call: receptionist behind a counter, desk phone ruled out (slashAt). */
export const ReceptionNoCall: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'slashAt', 1.8);
	const ringing = p.t < at ? Math.sin(p.t * 30) * 4 : 0;
	const s = ramp(p.t, at, at + 0.3);
	return (
		<>
			<Figure x={170} y={250} s={0.8} c={theme.type} far={mix(theme.type, theme.bg, 0.45)} />
			{/* counter */}
			<Capsule x={60} y={430} w={480} h={140} rx={14} c={theme.gore} />
			<Bar x1={50} y1={430} x2={550} y2={430} w={34} c={theme.type} />
			{/* desk phone */}
			<g transform={`rotate(${ringing} 430 380)`}>
				<Capsule x={355} y={350} w={150} h={64} rx={20} c={theme.type} />
				<path d="M 365 352 Q 430 292 495 352" fill="none" stroke={theme.type} strokeWidth={30} strokeLinecap="round" />
				<Disc cx={430} cy={382} r={12} c={theme.paper} />
			</g>
			{/* ringing marks fade once ruled out */}
			<g opacity={1 - s}>
				<Bar x1={330} y1={300} x2={310} y2={276} w={12} c={theme.type} />
				<Bar x1={530} y1={300} x2={550} y2={276} w={12} c={theme.type} />
			</g>
			{/* no-sign */}
			<g opacity={s > 0 ? 1 : 0} transform={`translate(430 360) scale(${0.6 + 0.4 * s}) translate(-430 -360)`}>
				<Ring cx={430} cy={360} r={112} w={24} c={theme.accent} />
				<Bar x1={430 - 79 * s} y1={360 - 79 * s} x2={430 + 79 * s} y2={360 + 79 * s} w={24} c={theme.accent} />
			</g>
		</>
	);
};

/** The patient remembers (bell at ringAt) and walks in to sit in the chair (sitAt). */
export const ChairArrive: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const ringAt = num(p, 'ringAt', 0.5);
	const sitAt = num(p, 'sitAt', 1.3);
	const walk = interpolate(p.t, [0, sitAt - 0.2], [0, 1], {...clamp, easing: easeOutExpo});
	const sit = ramp(p.t, sitAt - 0.15, sitAt + 0.25);
	const bell = ramp(p.t, ringAt - 0.25, ringAt) * (1 - sit);
	const swing = Math.sin((p.t - ringAt) * 16) * 14 * Math.max(0, 1 - Math.abs(p.t - ringAt - 0.3) / 0.5);
	const standX = -40 + walk * 170;
	return (
		<>
			<DentalChair {...p} />
			{/* standing, walking in from the reading start */}
			<g opacity={1 - sit}>
				<Figure x={standX} y={300} s={0.85} c={theme.gore} far={mix(theme.gore, theme.bg, 0.4)} />
				<g opacity={bell} transform={`rotate(${swing} ${standX} 150)`}>
					<Capsule x={standX - 30} y={150} w={60} h={66} rx={30} c={theme.accent} />
					<Capsule x={standX - 30} y={186} w={60} h={30} rx={4} c={theme.accent} />
					<Bar x1={standX - 44} y1={214} x2={standX + 44} y2={214} w={14} c={theme.accent} />
					<Disc cx={standX} cy={230} r={9} c={theme.accent} />
				</g>
			</g>
			{/* seated */}
			<g opacity={sit} transform={`translate(${(1 - sit) * -60} ${(1 - sit) * -40})`}>
				<Disc cx={462} cy={196} r={40} c={theme.gore} />
				<Bar x1={446} y1={252} x2={404} y2={352} w={56} c={theme.gore} />
				<Bar x1={396} y1={362} x2={250} y2={352} w={52} c={theme.gore} />
				<Bar x1={242} y1={360} x2={150} y2={448} w={44} c={theme.gore} />
				<Bar x1={430} y1={286} x2={340} y2={316} w={30} c={theme.gore} />
			</g>
		</>
	);
};

/** Free slots go live on the site: browser window with a slot grid; the gaps light up (glowAt). */
export const BrowserSlots: React.FC<PictoProps> = (p) => {
	const {theme, brand} = p;
	const at = num(p, 'glowAt', 0.8);
	const glow = ramp(p.t, at, at + 0.3);
	const pulse = 1 + 0.14 * Math.sin(Math.max(0, p.t - at) * 8) * Math.exp(-Math.max(0, p.t - at) * 1.5);
	const gaps = [1, 7, 11];
	const Logo = brand?.Logo;
	const frame = theme.type === theme.paper ? theme.tones[0] : theme.type;
	return (
		<>
			<Capsule x={50} y={80} w={500} h={450} rx={36} c={frame} />
			<Capsule x={70} y={150} w={460} h={360} rx={18} c={theme.paper} />
			{[0, 1, 2].map((i) => (
				<Disc key={i} cx={500 - i * 40} cy={115} r={11} c={theme.paper} o={0.7} />
			))}
			<g transform="translate(86 150) scale(0.26)">{Logo && <Logo color={frame} />}</g>
			<Capsule x={250} y={186} w={250} h={20} rx={10} c={frame} o={0.2} />
			{Array.from({length: 15}).map((_, i) => {
				const cx = 470 - (i % 5) * 85;
				const cy = 290 + Math.floor(i / 5) * 78;
				return gaps.includes(i) ? (
					<g key={i}>
						<Ring cx={cx} cy={cy} r={26 * pulse} w={9} c={theme.accent} o={0.25 + 0.75 * glow} />
						<Disc cx={cx} cy={cy} r={11 * glow} c={theme.accent} />
					</g>
				) : (
					<Disc key={i} cx={cx} cy={cy} r={28} c={theme.bg} />
				);
			})}
		</>
	);
};

/** A new patient books by themselves: figure with a «new» plus badge, a free slot fills (fillAt). */
export const NewBooking: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'fillAt', 0.9);
	const fill = ramp(p.t, at, at + 0.3);
	const badge = ramp(p.t, 0.15, 0.5);
	const arc = ramp(p.t, at - 0.5, at);
	return (
		<>
			<Figure x={150} y={300} s={0.95} c={theme.type} far={mix(theme.type, theme.bg, 0.45)} />
			<g transform={`translate(215 140) scale(${badge}) translate(-215 -140)`}>
				<Disc cx={215} cy={140} r={44} c={theme.accent} />
				<Bar x1={215} y1={116} x2={215} y2={164} w={14} c={theme.type} />
				<Bar x1={191} y1={140} x2={239} y2={140} w={14} c={theme.type} />
			</g>
			{/* booking path from the hand to the slot */}
			<path d="M 200 380 Q 300 250 400 300" fill="none" stroke={theme.gore} strokeWidth={10} strokeLinecap="round"
				strokeDasharray="4 26" pathLength={1000} strokeDashoffset={0} opacity={arc} />
			{/* slot board */}
			<Capsule x={330} y={180} w={230} h={330} rx={30} c={theme.type === theme.paper ? theme.tones[0] : theme.type} />
			{Array.from({length: 6}).map((_, i) => {
				const cx = 500 - (i % 2) * 110;
				const cy = 250 + Math.floor(i / 2) * 95;
				const gap = i === 2;
				return gap ? (
					<g key={i}>
						<Ring cx={cx} cy={cy} r={30} w={9} c={theme.accent} />
						<Disc cx={cx} cy={cy} r={30 * fill} c={theme.accent} />
					</g>
				) : (
					<Disc key={i} cx={cx} cy={cy} r={30} c={theme.paper} o={0.85} />
				);
			})}
		</>
	);
};

/** The price falls: old price above, struck (strikeT); the new price counts up (countT0 → countT1). */
export const PriceDrop: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const to = num(p, 'to', 750);
	const from = num(p, 'from', 1500);
	const t0 = num(p, 'countT0', 1.0);
	const t1 = num(p, 'countT1', 2.3);
	const st = num(p, 'strikeT', 3.4);
	const unit = (p.params?.unit as string) ?? '';
	const v = Math.round(to * easeOutExpo(Math.min(1, Math.max(0, (p.t - t0) / (t1 - t0)))));
	const strike = ramp(p.t, st, st + 0.3);
	const land = ramp(p.t, t1, t1 + 0.25);
	return (
		<>
			{/* old price */}
			<text x={300} y={170} textAnchor="middle" fill={theme.type} opacity={0.55 + 0.25 * (1 - strike)}
				style={{fontFamily: "'Inter Tight'", fontWeight: 800, fontSize: 120, letterSpacing: '-0.02em'}}>
				{from}
			</text>
			<Bar x1={160} y1={130} x2={160 + 280 * strike} y2={130} w={20} c={theme.accent} o={strike > 0 ? 1 : 0} />
			{/* down arrow between them */}
			<Bar x1={300} y1={205} x2={300} y2={262} w={18} c={theme.type} o={0.5} />
			<Bar x1={300} y1={268} x2={276} y2={240} w={18} c={theme.type} o={0.5} />
			<Bar x1={300} y1={268} x2={324} y2={240} w={18} c={theme.type} o={0.5} />
			{/* new price */}
			<g transform={`translate(300 430) scale(${1 + 0.06 * Math.sin(land * Math.PI)}) translate(-300 -430)`}>
				<text x={300} y={470} textAnchor="middle" fill={theme.accent}
					style={{fontFamily: "'Inter Tight'", fontWeight: 900, fontSize: 230, letterSpacing: '-0.03em'}}>
					{v}
				</text>
			</g>
			{unit && (
				<text x={300} y={565} textAnchor="middle" direction="rtl" fill={theme.type}
					style={{fontFamily: "'Alexandria'", fontWeight: 900, fontSize: 64}}>
					{unit}
				</text>
			)}
		</>
	);
};

/** Details sent to you: a document bubble flies into the phone (arriveAt), a tick confirms. */
export const MessageDocs: React.FC<PictoProps> = (p) => {
	const {theme} = p;
	const at = num(p, 'arriveAt', 0.5);
	const fly = interpolate(p.t, [at - 0.45, at], [0, 1], {...clamp, easing: easeOutExpo});
	const tick = ramp(p.t, at + 0.1, at + 0.4);
	const x = 120 + fly * 150;
	const y = 110 + fly * 160;
	const s = 1 - fly * 0.35;
	return (
		<>
			<g transform="translate(110 0)">
				<PhoneBody theme={theme} slots={0} />
			</g>
			<g transform={`translate(${x} ${y}) scale(${s})`}>
				<Capsule x={0} y={0} w={220} h={180} rx={36} c={theme.gore} />
				<path d="M 30 166 L 80 166 L 20 220 Z" fill={theme.gore} />
				{/* document */}
				<Capsule x={56} y={26} w={108} h={128} rx={14} c={theme.paper} />
				{[0, 1, 2, 3].map((i) => (
					<Bar key={i} x1={78} y1={56 + i * 24} x2={i === 3 ? 118 : 142} y2={56 + i * 24} w={10} c={theme.gore} o={0.8} />
				))}
			</g>
			<g opacity={tick} transform={`translate(0 ${(1 - tick) * 20})`}>
				<Disc cx={470} cy={470} r={50} c={theme.accent} />
				<path d="M 446 472 L 464 490 L 496 452" fill="none" stroke={theme.type} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
			</g>
		</>
	);
};

/** Share it with clinic owners: the brand tile in the middle sends arrows to three clinics. params shareAt, clinicsAt. */
export const ShareOut: React.FC<PictoProps> = (p) => {
	const {theme, brand} = p;
	const shareAt = num(p, 'shareAt', 0.3);
	const clinicsAt = num(p, 'clinicsAt', 1.4);
	const Logo = brand?.Logo;
	const targets = [
		{x: 500, y: 90},
		{x: 500, y: 510},
		{x: 90, y: 300},
	];
	const centre = ramp(p.t, 0, 0.35);
	return (
		<>
			{targets.map((tg, i) => {
				const a = ramp(p.t, shareAt + i * 0.15, shareAt + i * 0.15 + 0.35);
				const c = ramp(p.t, clinicsAt + i * 0.1, clinicsAt + i * 0.1 + 0.3);
				const sx = 300;
				const sy = 300;
				const ang = Math.atan2(tg.y - sy, tg.x - sx);
				const dist = Math.hypot(tg.x - sx, tg.y - sy);
				const r0 = 140;
				const r1 = r0 + (dist - 100 - r0) * a;
				const ex = sx + Math.cos(ang) * r1;
				const ey = sy + Math.sin(ang) * r1;
				const hx = (d: number, o: number) => ex - Math.cos(ang + o) * d;
				const hy = (d: number, o: number) => ey - Math.sin(ang + o) * d;
				return (
					<g key={i}>
						<g opacity={a > 0 ? 1 : 0}>
							<Bar x1={sx + Math.cos(ang) * r0} y1={sy + Math.sin(ang) * r0} x2={ex} y2={ey} w={18} c={theme.gore} o={a > 0.2 ? 1 : 0} />
							<Bar x1={ex} y1={ey} x2={hx(36, 0.6)} y2={hy(36, 0.6)} w={18} c={theme.gore} o={a > 0.2 ? 1 : 0} />
							<Bar x1={ex} y1={ey} x2={hx(36, -0.6)} y2={hy(36, -0.6)} w={18} c={theme.gore} o={a > 0.2 ? 1 : 0} />
						</g>
						{/* clinic: house block with a tooth sign */}
						<g opacity={c} transform={`translate(${tg.x} ${tg.y}) scale(${0.6 + 0.4 * c})`}>
							<path d="M -80 -10 L 0 -82 L 80 -10 Z" fill={theme.type} />
							<Capsule x={-66} y={-14} w={132} h={100} rx={10} c={theme.type} />
							<g transform="translate(0 34) scale(0.48)">
								<Tooth c={theme.bg} />
							</g>
						</g>
					</g>
				);
			})}
			<g transform={`translate(300 300) scale(${0.7 + 0.3 * centre}) translate(-300 -300)`} opacity={centre}>
				<Capsule x={190} y={190} w={220} h={220} rx={34} c={theme.accent} />
				<g transform="translate(196 206) scale(0.35)">{Logo && <Logo color={theme.paper} />}</g>
			</g>
		</>
	);
};

export const STORY_PICTOGRAMS = {
	coinsLost: CoinsLost,
	thoughtCrossed: ThoughtCrossed,
	adsCrowd: AdsCrowd,
	crowdCheck: CrowdCheck,
	secret: Secret,
	receptionNoCall: ReceptionNoCall,
	chairArrive: ChairArrive,
	browserSlots: BrowserSlots,
	newBooking: NewBooking,
	priceDrop: PriceDrop,
	messageDocs: MessageDocs,
	shareOut: ShareOut,
};
