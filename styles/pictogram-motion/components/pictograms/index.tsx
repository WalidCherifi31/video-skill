// Pictogram library. Each pictogram draws inside a 600×600 box using only the
// primitives (bars, discs, rings, capsules, half-discs), at most two tones
// (theme.type + theme.gore) plus paper/background cut-outs and the accent.
// t = seconds since the card started; every action finishes before the hero frame.
import React from 'react';
import {interpolate} from 'remotion';
import {Theme} from '../tokens';
import {Bar, Capsule, Disc, HalfDisc, Ring} from '../primitives';
import {easeOutExpo} from '../Type';
import {
	BellReminder, BrowserLogo, CalendarGaps, CalendarNoShow, ChairFilled, CoinDrop, CommentKeyword, DeskPhoneSlash, IconWall,
	MegaphoneCrossed, MegaphonesMultiply, PhoneRest, TapPhone, registerTiles,
} from './more';
import {STORY_PICTOGRAMS} from './story';

/** Per-video brand assets handed to the style (the style never imports a brand). */
export type Brand = {name: string; Logo?: React.FC<{color: string; draw?: number}>; color?: string};
export type PictoProps = {theme: Theme; t: number; params?: Record<string, unknown>; brand?: Brand};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ramp = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {...clamp, easing: easeOutExpo});

/** Calendar: 5×4 slot discs. mode 'fill' fills every slot in sequence. */
export const Calendar: React.FC<PictoProps> = ({theme, t, params}) => {
	const mode = (params?.mode as string) ?? 'fill';
	const fillStart = 0.35;
	const fillEnd = (params?.fillEnd as number) ?? 1.4;
	const n = 20;
	const filled = mode === 'fill' ? Math.floor(interpolate(t, [fillStart, fillEnd], [0, n], clamp) + 0.0001) : 0;
	return (
		<>
			<Capsule x={70} y={120} w={460} h={420} rx={52} c={theme.type} />
			<Capsule x={70} y={120} w={460} h={96} rx={52} c={theme.gore} />
			<Capsule x={70} y={170} w={460} h={46} rx={0} c={theme.gore} />
			<Bar x1={190} y1={86} x2={190} y2={160} w={36} c={theme.type} />
			<Bar x1={410} y1={86} x2={410} y2={160} w={36} c={theme.type} />
			{Array.from({length: n}).map((_, i) => {
				const col = i % 5;
				const row = Math.floor(i / 5);
				// RTL order: first slot is top-right
				const cx = 460 - col * 80;
				const cy = 272 + row * 74;
				const on = i < filled;
				const pop = on ? ramp(t, fillStart + (i / n) * (fillEnd - fillStart), fillStart + (i / n) * (fillEnd - fillStart) + 0.18) : 0;
				return (
					<g key={i}>
						<Ring cx={cx} cy={cy} r={24} w={8} c={theme.paper} o={0.35} />
						<Disc cx={cx} cy={cy} r={28 * pop} c={theme.bg} />
					</g>
				);
			})}
		</>
	);
};

/** Dental chair, side view, empty. */
export const DentalChair: React.FC<PictoProps> = ({theme}) => {
	return (
		<>
			{/* lamp */}
			<Bar x1={520} y1={60} x2={330} y2={60} w={24} c={theme.gore} />
			<Bar x1={330} y1={60} x2={330} y2={112} w={24} c={theme.gore} />
			<HalfDisc cx={330} cy={176} r={64} c={theme.type} facing="down" />
			{/* floor + pedestal */}
			<Bar x1={210} y1={540} x2={410} y2={540} w={40} c={theme.type} />
			<Bar x1={310} y1={420} x2={310} y2={530} w={60} c={theme.type} />
			{/* seat, backrest, headrest, leg rest */}
			<Bar x1={200} y1={404} x2={420} y2={404} w={70} c={theme.type} />
			<Bar x1={430} y1={396} x2={492} y2={232} w={70} c={theme.type} />
			<Bar x1={506} y1={180} x2={514} y2={150} w={58} c={theme.type} />
			<Bar x1={190} y1={410} x2={104} y2={500} w={62} c={theme.type} />
			{/* armrest + tray arm */}
			<Bar x1={262} y1={334} x2={372} y2={334} w={30} c={theme.gore} />
			<Bar x1={372} y1={334} x2={372} y2={372} w={22} c={theme.gore} />
		</>
	);
};

/** Phone showing booked slots, with a reminder bubble carrying a bell. */
export const PhoneReminder: React.FC<PictoProps> = ({theme, t, params}) => {
	const at = typeof params?.bubbleAt === 'number' ? (params.bubbleAt as number) : 0.85;
	const bubble = ramp(t, at - 0.4, at);
	const ring = Math.sin(t * 14) * 10 * Math.max(0, 1 - Math.abs(t - at - 0.45) / 0.5);
	const active = 1; // the highlighted slot (2nd)
	return (
		<>
			{/* phone */}
			<Capsule x={150} y={110} w={250} h={450} rx={54} c={theme.type} />
			<Capsule x={174} y={168} w={202} h={330} rx={20} c={theme.paper} />
			<Bar x1={252} y1={140} x2={298} y2={140} w={12} c={theme.paper} o={0.6} />
			<Disc cx={275} cy={528} r={14} c={theme.paper} o={0.6} />
			{[0, 1, 2, 3].map((i) => (
				<Bar key={i} x1={210} y1={214 + i * 78} x2={340} y2={214 + i * 78} w={40}
					c={i === active ? theme.type : theme.bg} />
			))}
			<Disc cx={318} cy={214 + active * 78} r={12} c={theme.paper} />
			{/* reminder bubble */}
			<g transform={`translate(${460} ${170}) scale(${bubble}) translate(${-460} ${-170})`}>
				<Capsule x={330} y={70} w={240} h={150} rx={75} c={theme.gore} />
				<path d="M 372 206 L 418 206 L 352 262 Z" fill={theme.gore} />
				<g transform={`rotate(${ring} 450 96)`}>
					<Disc cx={450} cy={98} r={10} c={theme.paper} />
					<Capsule x={418} y={104} w={64} h={78} rx={32} c={theme.paper} />
					<Capsule x={418} y={140} w={64} h={42} rx={4} c={theme.paper} />
					<Bar x1={404} y1={180} x2={496} y2={180} w={18} c={theme.paper} />
					<Disc cx={450} cy={200} r={11} c={theme.paper} />
				</g>
				<Bar x1={530} y1={110} x2={542} y2={96} w={10} c={theme.paper} o={0.8} />
				<Bar x1={538} y1={138} x2={556} y2={134} w={10} c={theme.paper} o={0.8} />
			</g>
		</>
	);
};

/** Crescent moon + clock at midnight + a strip of slots where one is booked in the accent. */
export const MidnightBooking: React.FC<PictoProps> = ({theme, t}) => {
	const slot = ramp(t, 0.6, 1.0);
	const hand = interpolate(t, [0, 0.9], [-60, 0], {...clamp, easing: easeOutExpo});
	return (
		<>
			{/* moon: disc with a bite taken by the background disc colour */}
			<Disc cx={112} cy={112} r={70} c={theme.type} />
			<Disc cx={148} cy={86} r={62} c={theme.disc} />
			{/* clock */}
			<Ring cx={360} cy={300} r={150} w={34} c={theme.type} />
			{[0, 90, 180, 270].map((a) => {
				const r = (a * Math.PI) / 180;
				return (
					<Bar key={a} x1={360 + Math.sin(r) * 100} y1={300 - Math.cos(r) * 100} x2={360 + Math.sin(r) * 116} y2={300 - Math.cos(r) * 116}
						w={18} c={theme.gore} />
				);
			})}
			<g transform={`rotate(${hand} 360 300)`}>
				<Bar x1={360} y1={300} x2={360} y2={184} w={26} c={theme.type} />
			</g>
			<g transform={`rotate(${hand * 2} 360 300)`}>
				<Bar x1={360} y1={300} x2={360} y2={216} w={34} c={theme.type} />
			</g>
			<Disc cx={360} cy={300} r={24} c={theme.type} />
			{/* slot strip */}
			{[0, 1, 2, 3, 4].map((i) => {
				const cx = 510 - i * 90;
				const booked = i === 2;
				return (
					<g key={i}>
						<Disc cx={cx} cy={540} r={30} c={theme.type} o={booked ? 0 : 1} />
						{booked && (
							<>
								<Ring cx={cx} cy={540} r={30} w={8} c={theme.accent} />
								<Disc cx={cx} cy={540} r={30 * slot} c={theme.accent} />
							</>
						)}
					</g>
				);
			})}
		</>
	);
};

/** Price tag, tilted, in the accent, with its string and three text bars. */
export const PriceTag: React.FC<PictoProps> = ({theme, t}) => {
	const swing = Math.sin(t * 5) * 6 * Math.max(0, 1 - t / 1.4);
	return (
		<g transform={`rotate(${-14 + swing} 300 300)`}>
			<path d="M 120 300 L 210 190 L 500 190 Q 530 190 530 220 L 530 380 Q 530 410 500 410 L 210 410 Z" fill={theme.accent}
				strokeLinejoin="round" stroke={theme.accent} strokeWidth={30} />
			<Disc cx={205} cy={300} r={30} c={theme.disc} />
			<Ring cx={205} cy={300} r={30} w={10} c={theme.type} />
			<Bar x1={205} y1={300} x2={90} y2={150} w={12} c={theme.type} />
			<Bar x1={290} y1={262} x2={470} y2={262} w={34} c={theme.bg} />
			<Bar x1={290} y1={318} x2={430} y2={318} w={34} c={theme.bg} />
			<Bar x1={290} y1={366} x2={380} y2={366} w={20} c={theme.bg} o={0.6} />
		</g>
	);
};

/** 11 — reminder, then the desk phone is crossed out (sub-beat on «ولا أحد»). */
export const PhoneReminderDesk: React.FC<PictoProps> = (p) => (
	<>
		<PhoneReminder {...p} />
		<DeskPhoneSlash {...p} />
	</>
);

export const PICTOGRAMS: Record<string, React.FC<PictoProps>> = {
	calendar: Calendar,
	dentalChair: DentalChair,
	phoneReminder: PhoneReminder,
	phoneReminderDesk: PhoneReminderDesk,
	midnightBooking: MidnightBooking,
	priceTag: PriceTag,
	megaphoneCrossed: MegaphoneCrossed,
	calendarNoShow: CalendarNoShow,
	coinDrop: CoinDrop,
	megaphonesMultiply: MegaphonesMultiply,
	bellReminder: BellReminder,
	browserLogo: BrowserLogo,
	tapPhone: TapPhone,
	chairFilled: ChairFilled,
	calendarGaps: CalendarGaps,
	phoneRest: PhoneRest,
	commentKeyword: CommentKeyword,
	iconWall: IconWall,
	...STORY_PICTOGRAMS,
};
registerTiles(PICTOGRAMS);
