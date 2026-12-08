// Pictograms for the remaining cards. Same rules as index.tsx: primitives only,
// 600×600 box, theme.type + theme.gore (+ paper / bg cut-outs / accent).
// Timing params (seconds since card start) come from the film data so actions
// land on the words that name them.
import React from 'react';
import {interpolate, random} from 'remotion';
import {Bar, Capsule, Disc, Ring} from '../primitives';
import {HueName, themeFor} from '../tokens';
import {easeOutExpo} from '../Type';
import type {PictoProps} from './index';
import {Calendar, DentalChair} from './index';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ramp = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {...clamp, easing: easeOutExpo});
const num = (p: PictoProps, k: string, d: number) => (typeof p.params?.[k] === 'number' ? (p.params[k] as number) : d);

// ---------- shared parts ----------
export const Megaphone: React.FC<{x: number; y: number; s?: number; c: string; c2: string}> = ({x, y, s = 1, c, c2}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{/* horn opens to the left (towards the reading direction in RTL) */}
		<path d="M 60 -40 L -70 -95 Q -90 -100 -90 -80 L -90 80 Q -90 100 -70 95 L 60 40 Z" fill={c} />
		<Capsule x={50} y={-46} w={70} h={92} rx={20} c={c} />
		<Bar x1={40} y1={40} x2={60} y2={110} w={30} c={c2} />
		<Capsule x={-104} y={-60} w={26} h={120} rx={13} c={c2} />
	</g>
);

const Slash: React.FC<{p: number; c: string; w?: number}> = ({p, c, w = 40}) => (
	<Bar x1={110} y1={110} x2={110 + 380 * p} y2={110 + 380 * p} w={w} c={c} o={p > 0 ? 1 : 0} />
);

export const Figure: React.FC<{x: number; y: number; s?: number; c: string; far: string}> = ({x, y, s = 1, c, far}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{/* far limbs first, mixed toward the background */}
		<Bar x1={-6} y1={20} x2={-40} y2={110} w={30} c={far} />
		<Bar x1={-10} y1={120} x2={-30} y2={230} w={36} c={far} />
		<Bar x1={0} y1={10} x2={0} y2={120} w={58} c={c} />
		<Bar x1={10} y1={20} x2={46} y2={108} w={30} c={c} />
		<Bar x1={10} y1={124} x2={28} y2={232} w={36} c={c} />
		<Disc cx={0} cy={-52} r={40} c={c} />
	</g>
);

export const PhoneBody: React.FC<{theme: PictoProps['theme']; slots?: number; active?: number}> = ({theme, slots = 4, active = -1}) => (
	<>
		<Capsule x={150} y={110} w={250} h={450} rx={54} c={theme.type} />
		<Capsule x={174} y={168} w={202} h={330} rx={20} c={theme.paper} />
		<Bar x1={252} y1={140} x2={298} y2={140} w={12} c={theme.paper} o={0.6} />
		<Disc cx={275} cy={528} r={14} c={theme.paper} o={0.6} />
		{Array.from({length: slots}).map((_, i) => (
			<Bar key={i} x1={210} y1={214 + i * 78} x2={340} y2={214 + i * 78} w={40} c={i === active ? theme.type : theme.bg} />
		))}
	</>
);

// ---------- card pictograms ----------

/** 02 — megaphone, a bar slashes across it on «إعلان». */
export const MegaphoneCrossed: React.FC<PictoProps> = (p) => {
	const s = ramp(p.t, num(p, 'slashAt', 1.2), num(p, 'slashAt', 1.2) + 0.25);
	return (
		<>
			<Megaphone x={310} y={300} s={1.5} c={p.theme.type} c2={p.theme.gore} />
			<Slash p={s} c={p.theme.paper} w={56} />
			<Slash p={s} c={p.theme.type} w={30} />
		</>
	);
};

/** 03 — one slot gets booked, then an X knocks it out on «وما يجي». */
export const CalendarNoShow: React.FC<PictoProps> = (p) => {
	const book = ramp(p.t, 0.35, 0.6);
	const x = ramp(p.t, num(p, 'xAt', 1.5), num(p, 'xAt', 1.5) + 0.25);
	const cx = 300;
	const cy = 346;
	return (
		<>
			<Calendar {...p} params={{mode: 'none'}} />
			<Disc cx={cx} cy={cy} r={34 * book * (1 - x * 0.15)} c={x > 0 ? p.theme.gore : p.theme.bg} />
			<g opacity={x > 0 ? 1 : 0} transform={`rotate(${(1 - x) * -90} ${cx} ${cy}) scale(1)`}>
				<Bar x1={cx - 56 * x} y1={cy - 56 * x} x2={cx + 56 * x} y2={cy + 56 * x} w={26} c={p.theme.paper} />
				<Bar x1={cx + 56 * x} y1={cy - 56 * x} x2={cx - 56 * x} y2={cy + 56 * x} w={26} c={p.theme.paper} />
			</g>
		</>
	);
};

/** 05 — a coin drops and bounces (fast card). */
export const CoinDrop: React.FC<PictoProps> = ({theme, t}) => {
	const fall = interpolate(t, [0, 0.35], [-420, 0], {...clamp, easing: (x) => x * x});
	const bounce = t > 0.35 ? -Math.abs(Math.sin((t - 0.35) * 9)) * 60 * Math.exp(-(t - 0.35) * 5) : 0;
	const y = 300 + fall + bounce;
	return (
		<>
			<Bar x1={120} y1={500} x2={480} y2={500} w={30} c={theme.gore} />
			<g transform={`translate(0 ${y - 300})`}>
				<Disc cx={300} cy={300} r={150} c={theme.type} />
				<Ring cx={300} cy={300} r={112} w={18} c={theme.bg} />
				<Disc cx={300} cy={300} r={58} c={theme.bg} />
				<Disc cx={300} cy={300} r={26} c={theme.type} />
			</g>
		</>
	);
};

/** 06 — one megaphone, then a pace-ladder run: they multiply across the grid on «يزيدون إعلانات». */
export const MegaphonesMultiply: React.FC<PictoProps> = (p) => {
	const at = num(p, 'multiplyAt', 3.6);
	const single = 1 - ramp(p.t, at, at + 0.3);
	const cells = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({r, c})));
	return (
		<>
			<g opacity={single}>
				<Megaphone x={310} y={300} s={1.5} c={p.theme.type} c2={p.theme.gore} />
			</g>
			{cells.map(({r, c}, i) => {
				const order = (r * 3 + (2 - c)) * 0.09; // RTL reading order
				const k = ramp(p.t, at + order, at + order + 0.25);
				return (
					<g key={i} opacity={k > 0 ? 1 : 0}>
						<Megaphone x={130 + c * 180 + (1 - k) * (r % 2 ? 140 : -140)} y={110 + r * 190} s={0.6} c={p.theme.type} c2={p.theme.gore} />
					</g>
				);
			})}
		</>
	);
};

/** 07 — a patient who forgets: the figure is faint until a bell rings over the head on «يتذكر». */
export const BellReminder: React.FC<PictoProps> = (p) => {
	const at = num(p, 'ringAt', 3.0);
	const bell = ramp(p.t, at - 0.3, at);
	const swing = Math.sin((p.t - at) * 16) * 14 * Math.max(0, 1 - Math.abs(p.t - at - 0.3) / 0.5);
	const solid = ramp(p.t, at, at + 0.4);
	return (
		<>
			<g opacity={0.35 + 0.65 * solid}>
				<Figure x={300} y={290} s={1.15} c={p.theme.type} far={p.theme.gore} />
			</g>
			<g opacity={bell} transform={`translate(0 ${(1 - bell) * -40}) rotate(${swing} 300 40)`}>
				<Disc cx={300} cy={40} r={12} c={p.theme.gore} />
				<Capsule x={258} y={48} w={84} h={96} rx={42} c={p.theme.gore} />
				<Capsule x={258} y={96} w={84} h={48} rx={4} c={p.theme.gore} />
				<Bar x1={240} y1={142} x2={360} y2={142} w={20} c={p.theme.gore} />
				<Disc cx={300} cy={166} r={13} c={p.theme.gore} />
			</g>
		</>
	);
};

/** 09 — the clinic's own booking site: browser window with the logo and slots. */
export const BrowserLogo: React.FC<PictoProps> = (p) => {
	const {theme, t, brand} = p;
	const Logo = brand?.Logo;
	const at = num(p, 'logoAt', 0.4); // the logo draws itself on the word that names it
	const logo = interpolate(t, [at, at + 1.0], [0, 1], clamp);
	return (
		<>
			<Capsule x={50} y={90} w={500} h={430} rx={36} c={theme.type} />
			<Capsule x={70} y={160} w={460} h={340} rx={18} c={theme.paper} />
			{[0, 1, 2].map((i) => (
				<Disc key={i} cx={500 - i * 40} cy={125} r={11} c={theme.paper} o={0.7} />
			))}
			<Capsule x={90} y={112} w={260} h={26} rx={13} c={theme.paper} o={0.25} />
			<g transform="translate(150 150) scale(0.5)">
				{Logo && <Logo color={theme.type} draw={logo} />}
			</g>
			{[0, 1, 2].map((i) => (
				<Bar key={i} x1={150 + i * 110} y1={452} x2={210 + i * 110} y2={452} w={34} c={i === 1 ? theme.bg : theme.gore} o={i === 1 ? 1 : 0.35} />
			))}
		</>
	);
};

/** 10 — a fingertip taps a free slot on the phone (on «بروحه»). */
export const TapPhone: React.FC<PictoProps> = (p) => {
	const at = num(p, 'tapAt', 1.4);
	const press = ramp(p.t, at - 0.35, at);
	const ripple = ramp(p.t, at, at + 0.5);
	const booked = p.t >= at;
	return (
		<>
			<PhoneBody theme={p.theme} active={booked ? 2 : -1} />
			<Ring cx={300} cy={370} r={30 + ripple * 60} w={10} c={p.theme.gore} o={(1 - ripple) * (booked ? 1 : 0)} />
			{/* fingertip: capsule coming from the lower right */}
			<g transform={`translate(${(1 - press) * 160} ${(1 - press) * 160})`}>
				<Bar x1={330} y1={400} x2={470} y2={560} w={70} c={p.theme.gore} />
				<Disc cx={322} cy={392} r={38} c={p.theme.gore} />
			</g>
		</>
	);
};

/** 11b — desk phone that gets crossed out (overlay for card 11 from «ولا أحد»). */
export const DeskPhoneSlash: React.FC<PictoProps> = (p) => {
	const at = num(p, 'slashAt', 3.8);
	const show = ramp(p.t, at - 0.5, at - 0.2);
	const s = ramp(p.t, at, at + 0.25);
	return (
		<g opacity={show} transform={`translate(0 ${(1 - show) * 40})`}>
			<Capsule x={420} y={470} w={170} h={92} rx={24} c={p.theme.gore} />
			<path d="M 430 470 Q 505 400 580 470" fill="none" stroke={p.theme.type} strokeWidth={34} strokeLinecap="round" />
			<Bar x1={420} y1={440} x2={420 + 180 * s} y2={440 + 140 * s} w={22} c={p.theme.paper} o={s > 0 ? 1 : 0} />
		</g>
	);
};

/** 12 — the chair from card 04, now with the patient seated. */
export const ChairFilled: React.FC<PictoProps> = (p) => {
	const sit = ramp(p.t, 0.25, 0.75);
	return (
		<>
			<DentalChair {...p} />
			<g transform={`translate(${(1 - sit) * -60} ${(1 - sit) * -40})`} opacity={sit}>
				<Disc cx={462} cy={196} r={40} c={p.theme.gore} />
				<Bar x1={446} y1={252} x2={404} y2={352} w={56} c={p.theme.gore} />
				<Bar x1={396} y1={362} x2={250} y2={352} w={52} c={p.theme.gore} />
				<Bar x1={242} y1={360} x2={150} y2={448} w={44} c={p.theme.gore} />
				<Bar x1={430} y1={286} x2={340} y2={316} w={30} c={p.theme.gore} />
			</g>
		</>
	);
};

/** 13 — booked calendar with gaps; the gaps light up as rings on «يبين». */
export const CalendarGaps: React.FC<PictoProps> = (p) => {
	const at = num(p, 'glowAt', 3.7);
	const glow = ramp(p.t, at, at + 0.3);
	const pulse = 1 + 0.12 * Math.sin(Math.max(0, p.t - at) * 8) * Math.exp(-Math.max(0, p.t - at) * 1.5);
	const gaps = [2, 8, 13, 17];
	return (
		<>
			<Calendar {...p} params={{mode: 'none'}} />
			{Array.from({length: 20}).map((_, i) => {
				const cx = 460 - (i % 5) * 80;
				const cy = 272 + Math.floor(i / 5) * 74;
				return gaps.includes(i) ? (
					<Ring key={i} cx={cx} cy={cy} r={24 * pulse} w={9} c={p.theme.accent} o={0.25 + 0.75 * glow} />
				) : (
					<Disc key={i} cx={cx} cy={cy} r={28} c={p.theme.bg} />
				);
			})}
		</>
	);
};

/** 15 — the phone lies at rest while the calendar behind fills by itself. */
export const PhoneRest: React.FC<PictoProps> = (p) => {
	const fill = interpolate(p.t, [0.2, 1.6], [0, 20], clamp);
	return (
		<>
			<g transform="translate(60 -60) scale(0.8)">
				<Capsule x={70} y={120} w={460} h={420} rx={52} c={p.theme.gore} />
				{Array.from({length: 20}).map((_, i) => (
					<Disc key={i} cx={460 - (i % 5) * 80} cy={272 + Math.floor(i / 5) * 74} r={26 * Math.min(1, Math.max(0, fill - i))} c={p.theme.paper} />
				))}
			</g>
			{/* phone lying flat, screen dark */}
			<Bar x1={80} y1={540} x2={520} y2={540} w={18} c={p.theme.gore} />
			<Capsule x={130} y={452} w={340} h={74} rx={30} c={p.theme.type} />
			<Capsule x={160} y={468} w={280} h={42} rx={12} c={p.theme.bg} />
		</>
	);
};

/** 17 — comment bubble; the keyword types on. */
export const CommentKeyword: React.FC<PictoProps> = (p) => {
	const word = (p.params?.word as string) ?? 'مواعيد';
	const at = num(p, 'typeAt', 0.3);
	const chars = Math.round(interpolate(p.t, [at, at + 0.7], [0, word.length], clamp));
	const pop = ramp(p.t, 0, 0.35);
	return (
		<g transform={`translate(300 300) scale(${0.6 + 0.4 * pop}) translate(-300 -300)`}>
			<Capsule x={60} y={150} w={480} h={230} rx={115} c={p.theme.accent} />
			<path d="M 420 360 L 480 360 L 500 450 Z" fill={p.theme.accent} />
			<text x={300} y={296} textAnchor="middle" direction="rtl" fill={p.theme.bg}
				style={{fontFamily: "'Alexandria'", fontWeight: 900, fontSize: 110}}>
				«{word.slice(0, chars)}»
			</text>
		</g>
	);
};

/** 18 — icon wall: every pictogram of the film returns as tiles around the logo. Camera pulls back. */
export const IconWall: React.FC<PictoProps> = (p) => {
	const tiles = (p.params?.tiles as {name: string; hue: HueName}[]) ?? [];
	const pull = interpolate(p.t, [0, 1.2], [0, 1], {...clamp, easing: easeOutExpo});
	const scale = 3 - 2 * pull; // centre tile fills the stage, then the wall appears
	const T = 200;
	return (
		<g transform={`translate(300 300) scale(${scale}) translate(-300 -300)`}>
			{Array.from({length: 9}).map((_, i) => {
				const r = Math.floor(i / 3);
				const c = i % 3;
				const x = c * T;
				const y = r * T;
				if (i === 4) {
					return (
						<g key={i}>
							<rect x={x + 6} y={y + 6} width={T - 12} height={T - 12} rx={24} fill={p.theme.paper} />
							<g transform={`translate(${x + 6} ${y + 18}) scale(${(T - 12) / 600})`}>
								{p.brand?.Logo && <p.brand.Logo color={p.theme.bg} />}
							</g>
						</g>
					);
				}
				const tile = tiles[i > 4 ? i - 1 : i];
				const delay = random(`wall-${i}`) * 0.3;
				const k = interpolate(p.t, [0.4 + delay, 0.7 + delay], [0, 1], clamp);
				return (
					<g key={i} opacity={k}>
						<rect x={x + 6} y={y + 6} width={T - 12} height={T - 12} rx={24} fill={tile ? themeFor(tile.hue, p.theme.accent).bg : p.theme.disc} />
						{tile && <TileGlyph name={tile.name} x={x + 6} y={y + 6} size={T - 12} hue={tile.hue} accent={p.theme.accent} />}
					</g>
				);
			})}
		</g>
	);
};

// small static glyphs for the wall
const TileGlyph: React.FC<{name: string; x: number; y: number; size: number; hue: HueName; accent: string}> = ({name, x, y, size, hue, accent}) => {
	const C = TILE_COMPONENTS[name];
	if (!C) return null;
	return (
		<g transform={`translate(${x + size * 0.12} ${y + size * 0.12}) scale(${(size * 0.76) / 600})`}>
			<C theme={themeFor(hue, accent)} t={10} />
		</g>
	);
};

const TILE_COMPONENTS: Record<string, React.FC<PictoProps>> = {};
export const registerTiles = (m: Record<string, React.FC<PictoProps>>) => Object.assign(TILE_COMPONENTS, m);
