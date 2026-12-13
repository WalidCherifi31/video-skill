// The room kit (style.md §6): one warm room, drawn flat with a thin prop line and one shade.
// Two matching views: side (sitting, three-quarter) and front (sofa, table in front).
import React from 'react';
import {C} from './palette';

const L = {stroke: C.propLine, strokeWidth: 3, strokeLinejoin: 'round' as const};
const BOOKS = ['#B0563F', '#6F8B6A', '#D9A54C', '#5C7891', '#9C6B4E', '#C98B6B', '#7A6A8E', '#A84E3C', '#E2C58F'];

/** Wall clock; `min` = minutes after 12:00, hands follow. `spin` adds swirl lines. */
export const Clock: React.FC<{x: number; y: number; r: number; min: number; spin?: number}> = ({x, y, r, min, spin = 0}) => {
	const ma = (min % 60) * 6;
	const ha = (min / 60) * 30;
	return (
		<g>
			<circle cx={x + 4} cy={y + 6} r={r} fill="#000" opacity={0.08} />
			<circle cx={x} cy={y} r={r} fill="#4B4743" stroke={C.ink} strokeWidth={3} />
			<circle cx={x} cy={y} r={r * 0.84} fill="#F7F1E6" />
			{Array.from({length: 12}, (_, i) => (
				<line key={i} x1={x} x2={x} y1={y - r * 0.74} y2={y - r * (i % 3 ? 0.68 : 0.62)} stroke={C.ink} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30} ${x} ${y})`} />
			))}
			<line x1={x} y1={y} x2={x} y2={y - r * 0.42} stroke={C.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${ha} ${x} ${y})`} />
			<line x1={x} y1={y} x2={x} y2={y - r * 0.62} stroke={C.ink} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ma} ${x} ${y})`} />
			<circle cx={x} cy={y} r={5} fill={C.ink} />
			{spin > 0 && (
				<g fill="none" stroke={C.ink} strokeLinecap="round" opacity={spin}>
					<path d={`M${x - r * 1.25} ${y + r * 0.1} A ${r * 1.3} ${r * 1.15} 0 0 1 ${x + r * 0.6} ${y - r * 1.2}`} strokeWidth={4} />
					<path d={`M${x - r * 1.05} ${y - r * 0.3} A ${r * 1.15} ${r} 0 0 1 ${x + r * 0.2} ${y - r * 1.15}`} strokeWidth={3} />
					<path d={`M${x + r * 1.25} ${y - r * 0.1} A ${r * 1.3} ${r * 1.15} 0 0 1 ${x - r * 0.4} ${y + r * 1.2}`} strokeWidth={4} />
				</g>
			)}
		</g>
	);
};

export const Bookshelf: React.FC<{x: number; y: number; w: number; h: number; rows: number}> = ({x, y, w, h, rows}) => {
	const rh = h / rows;
	return (
		<g>
			<rect x={x} y={y} width={w} height={h} fill={C.wood} {...L} />
			{Array.from({length: rows}, (_, r) => {
				const ry = y + r * rh + 14;
				let bx = x + 16;
				const books: React.ReactNode[] = [];
				let i = 0;
				while (bx < x + w - 40 && i < 12) {
					const bw = 16 + ((r * 7 + i * 13) % 4) * 6;
					const bh = rh - 30 - ((r * 3 + i * 5) % 3) * 12;
					const lean = i === 8 && r % 2 ? 8 : 0;
					books.push(<rect key={i} x={bx} y={ry + rh - 24 - bh} width={bw} height={bh} fill={BOOKS[(r * 4 + i) % BOOKS.length]} stroke={C.propLine} strokeWidth={2} transform={lean ? `rotate(${lean} ${bx} ${ry + rh - 24})` : undefined} />);
					bx += bw + 3;
					i++;
					if (i === 5 && r % 2 === 0) bx += 40;
				}
				return (
					<g key={r}>
						<rect x={x + 10} y={y + r * rh + 8} width={w - 20} height={rh - 18} fill={C.woodDark} />
						{books}
						<rect x={x + 6} y={y + (r + 1) * rh - 12} width={w - 12} height={12} fill="#A8693A" {...L} />
					</g>
				);
			})}
		</g>
	);
};

export const Plant: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{[-60, -35, -12, 10, 32, 55, -80, 75].map((a, i) => (
			<path key={i} d="M0 0 C -12 -40 -10 -80 0 -110 C 10 -80 12 -40 0 0 Z" fill={i % 2 ? '#6E9A52' : '#5B8746'} stroke="#3F5F31" strokeWidth={2} transform={`rotate(${a}) scale(${0.8 + (i % 3) * 0.15})`} />
		))}
		<path d="M-40 0 L40 0 L32 60 L-32 60 Z" fill="#C9C1B4" {...L} />
	</g>
);

export const PendantLamp: React.FC<{x: number; y: number; glow?: boolean}> = ({x, y, glow = true}) => (
	<g>
		<line x1={x} y1={0} x2={x} y2={y - 40} stroke="#4A4743" strokeWidth={4} />
		{glow && <ellipse cx={x} cy={y + 30} rx={160} ry={90} fill="#FFE6B0" opacity={0.35} filter="url(#ct-soft)" />}
		<path d={`M${x - 85} ${y + 10} Q${x - 70} ${y - 50} ${x} ${y - 52} Q${x + 70} ${y - 50} ${x + 85} ${y + 10} Z`} fill="#555A5E" stroke={C.ink} strokeWidth={3} />
		<ellipse cx={x} cy={y + 10} rx={85} ry={10} fill="#3D4144" />
		<ellipse cx={x} cy={y + 12} rx={30} ry={8} fill="#FFF1C9" />
	</g>
);

export const Cushion: React.FC<{x: number; y: number; w: number; h: number; a: number; c?: string}> = ({x, y, w, h, a, c = C.cushion}) => (
	<g transform={`translate(${x} ${y}) rotate(${a})`}>
		<path d={`M${-w / 2} ${-h / 2 + 10} Q0 ${-h / 2 - 12} ${w / 2} ${-h / 2 + 10} Q${w / 2 + 12} 0 ${w / 2} ${h / 2 - 10} Q0 ${h / 2 + 12} ${-w / 2} ${h / 2 - 10} Q${-w / 2 - 12} 0 ${-w / 2} ${-h / 2 + 10} Z`} fill={c} stroke={C.propLine} strokeWidth={3} />
		<path d={`M${-w / 3} ${-h / 5} l${w / 6} ${h / 8} l${w / 6} ${-h / 8} l${w / 6} ${h / 8} M${-w / 3} ${h / 6} l${w / 6} ${h / 8} l${w / 6} ${-h / 8} l${w / 6} ${h / 8}`} fill="none" stroke="#C47F38" strokeWidth={4} />
	</g>
);

export const Wall: React.FC<{beamFrom: number}> = ({beamFrom}) => (
	<g>
		<defs>
			<linearGradient id="ct-wall" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={1080} y2={768}>
				<stop offset="0" stopColor={C.wallShade} />
				<stop offset="0.55" stopColor={C.wall} />
				<stop offset="1" stopColor="#EED2AA" />
			</linearGradient>
			<linearGradient id="ct-beam" x1="1" y1="0" x2="0" y2="0.6">
				<stop offset="0" stopColor={C.beam} stopOpacity={0.75} />
				<stop offset="1" stopColor={C.beam} stopOpacity={0} />
			</linearGradient>
		</defs>
		<rect x={-1400} y={0} width={3900} height={1920} fill="url(#ct-wall)" />
		<path d={`M${beamFrom} 0 L${beamFrom + 350} 0 L${beamFrom - 900} 1500 L${beamFrom - 1250} 1500 Z`} fill="url(#ct-beam)" />
	</g>
);

const Corkboard: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<rect x={x} y={y} width={290} height={200} rx={6} fill="#C9A06C" stroke="#7A5232" strokeWidth={10} />
		{[[20, 20, '#FBF6EA', -4], [95, 30, '#F2E7B6', 3], [175, 18, '#FBF6EA', 5], [40, 105, '#F2D27A', -6], [130, 110, '#FBF6EA', 2], [205, 100, '#BFD9C6', -3]].map(([dx, dy, c, a], i) => (
			<g key={i} transform={`rotate(${a} ${x + (dx as number) + 30} ${y + (dy as number) + 30})`}>
				<rect x={x + (dx as number)} y={y + (dy as number)} width={62} height={70} fill={c as string} stroke={C.propLine} strokeWidth={2} />
				<path d={`M${x + (dx as number) + 10} ${y + (dy as number) + 24} h40 M${x + (dx as number) + 10} ${y + (dy as number) + 38} h34 M${x + (dx as number) + 10} ${y + (dy as number) + 52} h38`} stroke="#9A8A78" strokeWidth={3} />
				<circle cx={x + (dx as number) + 31} cy={y + (dy as number) + 6} r={5} fill={C.red} />
			</g>
		))}
	</g>
);

const DeskLamp: React.FC<{x: number; y: number; s: number; flip?: boolean}> = ({x, y, s, flip}) => (
	<g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#5D6266" stroke={C.ink} strokeWidth={2.5}>
		<ellipse cx={0} cy={0} rx={36} ry={9} />
		<path d="M0 -4 L-18 -90 L40 -140" fill="none" strokeWidth={8} stroke="#4E5357" />
		<path d="M30 -160 L80 -128 L58 -100 Z" />
	</g>
);

/** Side view (reference 0–10 s): bookshelf left, desk, cork board and chair behind, slate sofa in front. */
export const RoomSide: React.FC<{min: number; spin?: number}> = ({min, spin}) => (
	<g>
		<Wall beamFrom={980} />
		<g filter="url(#ct-depth)">
			<Bookshelf x={-20} y={250} w={250} h={770} rows={5} />
			<PendantLamp x={690} y={110} />
			<Clock x={420} y={256} r={96} min={min} spin={spin} />
			<Corkboard x={700} y={330} />
			{/* desk behind */}
			<rect x={420} y={640} width={680} height={26} fill="#A8693A" {...L} />
			<rect x={440} y={666} width={20} height={300} fill={C.woodDark} />
			<rect x={1020} y={666} width={20} height={300} fill={C.woodDark} />
			<g>
				<rect x={640} y={530} width={170} height={110} rx={8} fill="#D9D6D0" stroke={C.propLine} strokeWidth={3} />
				<rect x={652} y={542} width={146} height={86} rx={4} fill="#EEF2F4" />
				<path d="M668 560 h90 M668 578 h110 M668 596 h70" stroke="#B5BFC6" strokeWidth={6} />
				<rect x={620} y={636} width={210} height={10} rx={4} fill="#BDB8B0" />
			</g>
			<DeskLamp x={900} y={640} s={1} />
			<rect x={520} y={590} width={36} height={50} fill="#C7BFB2" {...L} />
			<path d="M528 590 l-6 -40 M538 590 l2 -46 M548 590 l10 -36" stroke="#B0563F" strokeWidth={5} />
			<rect x={455} y={600} width={60} height={40} fill="#9C6B4E" stroke={C.propLine} strokeWidth={2} />
			<rect x={458} y={582} width={56} height={18} fill="#5C7891" stroke={C.propLine} strokeWidth={2} />
			{/* office chair */}
			<g fill="#66696B" stroke={C.ink} strokeWidth={3}>
				<path d="M890 540 Q900 470 960 470 Q1020 470 1030 540 L1040 720 L880 720 Z" />
				<rect x={860} y={720} width={200} height={34} rx={14} />
				<rect x={950} y={754} width={20} height={130} />
				<path d="M880 900 L1040 900" strokeWidth={10} stroke="#55585A" />
			</g>
			{/* side table + plant left of the hero */}
			<rect x={250} y={760} width={170} height={20} fill="#A8693A" {...L} />
			<rect x={266} y={780} width={14} height={220} fill={C.woodDark} />
			<rect x={390} y={780} width={14} height={220} fill={C.woodDark} />
			<Plant x={330} y={700} s={1.25} />
			<path d="M270 760 l40 -14 l50 10 l-40 10 Z" fill={C.paper} stroke={C.propLine} strokeWidth={2} />
			<SideWindow x={-760} y={300} />
			<FloorLamp x={-180} y={1080} />
			<Bookshelf x={1300} y={330} w={300} h={700} rows={4} />
			<rect x={1700} y={380} width={220} height={260} fill="#B88A5A" stroke={C.propLine} strokeWidth={4} />
			<rect x={1720} y={400} width={180} height={220} fill="#F2E2CC" />
			<circle cx={1810} cy={490} r={50} fill="#E89A7C" opacity={0.8} />
			<Plant x={2000} y={1000} s={1.4} />
		</g>
		{/* sofa: back, seat, front */}
		<g>
			<path d="M-1400 1078 L-20 1070 Q540 1030 1100 1070 L2500 1078 L2500 1420 L-1400 1420 Z" fill={C.sofaSide} stroke={C.ink} strokeWidth={4} />
			<path d="M360 1060 L360 1400 M760 1052 L760 1400" stroke="#4C575B" strokeWidth={5} />
			{[[180, 1180], [560, 1170], [930, 1180]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#4C575B" />)}
			<path d="M-1400 1406 L-20 1400 Q540 1370 1100 1400 L2500 1406 L2500 1720 L-1400 1720 Z" fill="#6A787D" stroke={C.ink} strokeWidth={4} />
			<path d="M-1400 1700 L2500 1700 L2500 1920 L-1400 1920 Z" fill="#4E595D" stroke={C.ink} strokeWidth={4} />
			<path d="M540 1400 L540 1700" stroke="#556266" strokeWidth={4} />
			<Cushion x={70} y={1250} w={260} h={230} a={-12} />
			<Cushion x={1010} y={1230} w={240} h={220} a={10} c="#D8955A" />
		</g>
	</g>
);

/** Front view (reference 10.2–15.4 s and 18.4–20 s): sofa behind the hero, coffee table in front. */
export const RoomFrontBack: React.FC<{min: number; spin?: number}> = ({min, spin}) => (
	<g>
		<Wall beamFrom={1050} />
		<g filter="url(#ct-depth)">
			<Bookshelf x={-30} y={330} w={270} h={820} rows={5} />
			<PendantLamp x={540} y={120} />
			<Clock x={330} y={300} r={92} min={min} spin={spin} />
			{/* framed picture */}
			<rect x={780} y={260} width={220} height={250} fill="#B88A5A" stroke={C.propLine} strokeWidth={4} />
			<rect x={800} y={280} width={180} height={210} fill="#F2E2CC" />
			<circle cx={900} cy={370} r={48} fill="#E89A7C" opacity={0.8} />
			<path d="M810 470 Q860 420 900 450 Q940 410 970 470 Z" fill="#C98B6B" />
			{/* desk + monitor right */}
			<rect x={760} y={780} width={340} height={22} fill="#A8693A" {...L} />
			<rect x={850} y={630} width={200} height={140} rx={8} fill="#2F3337" stroke={C.ink} strokeWidth={3} />
			<rect x={862} y={642} width={176} height={110} rx={4} fill="#4A5259" />
			<rect x={938} y={770} width={24} height={12} fill="#2F3337" />
			<DeskLamp x={790} y={780} s={0.85} flip />
			<rect x={260} y={650} width={50} height={60} fill="#5C7891" stroke={C.propLine} strokeWidth={2} />
			<path d="M268 650 l-8 -40 M282 650 l0 -46 M296 650 l10 -36" stroke="#D9A54C" strokeWidth={6} />
		</g>
		{/* sofa */}
		<g>
			<path d="M60 1100 Q540 1060 1020 1100 L1020 1360 L60 1360 Z" fill={C.sofaFront} stroke={C.ink} strokeWidth={4} />
			<path d="M380 1085 L380 1350 M700 1085 L700 1350" stroke="#6B7874" strokeWidth={5} />
			<rect x={-20} y={1140} width={130} height={340} rx={40} fill="#738280" stroke={C.ink} strokeWidth={4} />
			<rect x={970} y={1140} width={130} height={340} rx={40} fill="#738280" stroke={C.ink} strokeWidth={4} />
			<path d="M90 1340 Q540 1320 990 1340 L990 1480 L90 1480 Z" fill="#8A9894" stroke={C.ink} strokeWidth={4} />
			<Cushion x={190} y={1190} w={210} h={180} a={-8} />
			<Cushion x={890} y={1190} w={210} h={180} a={8} />
		</g>
		{/* floor */}
		<rect x={0} y={1480} width={1080} height={440} fill={C.floor} />
		<ellipse cx={540} cy={1800} rx={620} ry={160} fill={C.rug} opacity={0.7} />
	</g>
);

/** the coffee table in front of the hero, with books, papers and (optionally) the phone */
export const CoffeeTable: React.FC<{phone?: boolean}> = ({phone}) => (
	<g>
		<rect x={120} y={1640} width={26} height={250} fill={C.woodDark} stroke={C.ink} strokeWidth={3} />
		<rect x={934} y={1640} width={26} height={250} fill={C.woodDark} stroke={C.ink} strokeWidth={3} />
		<path d="M40 1600 Q540 1560 1040 1600 L1040 1650 Q540 1690 40 1650 Z" fill={C.tableTop} stroke={C.ink} strokeWidth={4} />
		<path d="M40 1600 Q540 1560 1040 1600 Q540 1630 40 1600 Z" fill="#9E5C3D" />
		{/* books stack left */}
		{['#B0563F', '#5C7891', '#D9A54C', '#6F8B6A'].map((c, i) => (
			<rect key={i} x={110 + (i % 2) * 8} y={1560 - i * 26} width={190} height={26} rx={4} fill={c} stroke={C.ink} strokeWidth={3} />
		))}
		{/* papers */}
		<path d="M420 1590 L560 1570 L600 1600 L450 1618 Z" fill={C.paper} stroke={C.propLine} strokeWidth={2} />
		<path d="M640 1595 L800 1580 L830 1606 L660 1622 Z" fill="#FBF6EA" stroke={C.propLine} strokeWidth={2} />
		<rect x={850} y={1580} width={50} height={40} fill="#F2D27A" stroke={C.propLine} strokeWidth={2} transform="rotate(-8 875 1600)" />
		{phone && <rect x={560} y={1574} width={120} height={36} rx={10} fill="#2E3440" stroke={C.ink} strokeWidth={4} transform="rotate(-6 620 1592)" />}
	</g>
);

// ---------------------------------------------------------------------------------------------------------
// The clinic (pilot «راتب شهر واحد»): the same warm room kit, front view. DR stands front left, the dental
// chair is back right. `calPage` = calendar page offset (flips), `min` = clock minutes.

const ToothPoster: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<rect x={x} y={y} width={200} height={260} fill="#B88A5A" stroke={C.propLine} strokeWidth={4} />
		<rect x={x + 16} y={y + 16} width={168} height={228} fill="#DDEFF3" />
		<path transform={`translate(${x + 100} ${y + 120}) scale(1.5)`} d="M-30 -36 C -16 -44 -6 -34 0 -34 C 6 -34 16 -44 30 -36 C 44 -26 38 0 30 14 C 26 24 26 44 16 44 C 8 44 8 20 0 20 C -8 20 -8 44 -16 44 C -26 44 -26 24 -30 14 C -38 0 -44 -26 -30 -36 Z" fill="#fff" stroke={C.propLine} strokeWidth={3} />
		<path d={`M${x + 40} ${y + 220} h120`} stroke="#8FB7C2" strokeWidth={8} strokeLinecap="round" />
	</g>
);

export const WallCalendar: React.FC<{x: number; y: number; flip?: number}> = ({x, y, flip = 0}) => (
	<g>
		<rect x={x} y={y} width={150} height={170} rx={6} fill="#FBF6EA" stroke={C.propLine} strokeWidth={3} />
		<rect x={x} y={y} width={150} height={40} rx={6} fill={C.red} />
		{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={x + 14 + c * 26} y={y + 54 + r * 26} width={16} height={14} fill={r === 1 && c === 2 ? C.red : '#CFC6B6'} />))}
		{/* a page lifting (0 → 1) */}
		{flip > 0 && flip < 1 && <path d={`M${x} ${y + 40} L${x + 150} ${y + 40} L${x + 150 - 40 * flip} ${y + 40 + 130 * (1 - flip)} L${x} ${y + 170 - 120 * flip} Z`} fill="#FFFFFF" stroke={C.propLine} strokeWidth={2} opacity={0.95} />}
		<circle cx={x + 40} cy={y + 4} r={7} fill="#6B6B6B" />
		<circle cx={x + 110} cy={y + 4} r={7} fill="#6B6B6B" />
	</g>
);

const DentalChair: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		{/* overhead lamp on its arm */}
		<path d="M150 -1000 L150 -880 L40 -780" fill="none" stroke="#9AA0A4" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		<path d="M-10 -800 L90 -800 L80 -740 L0 -740 Z" fill="#D9DDE0" stroke={C.ink} strokeWidth={3} />
		<ellipse cx={40} cy={-742} rx={36} ry={8} fill="#FFF6D8" />
		{/* base and column */}
		<ellipse cx={0} cy={0} rx={150} ry={22} fill="#C9CDD0" stroke={C.ink} strokeWidth={3} />
		<rect x={-30} y={-230} width={60} height={230} fill="#DADDE0" stroke={C.ink} strokeWidth={3} />
		{/* seat, back (reclined) and headrest */}
		<path d="M-190 -250 Q-200 -300 -150 -300 L170 -300 Q210 -300 200 -250 L190 -220 L-180 -220 Z" fill="#5E8F96" stroke={C.ink} strokeWidth={4} />
		<path d="M150 -300 L230 -560 Q240 -600 205 -604 L170 -600 Q150 -598 140 -560 L80 -300 Z" fill="#5E8F96" stroke={C.ink} strokeWidth={4} />
		<rect x={170} y={-680} width={90} height={70} rx={30} fill="#4F7C82" stroke={C.ink} strokeWidth={4} transform="rotate(16 215 -645)" />
		<path d="M-190 -300 Q-240 -300 -250 -250 L-260 -120" fill="none" stroke="#5E8F96" strokeWidth={40} strokeLinecap="round" />
		{/* tray */}
		<path d="M-60 -420 L-220 -420" stroke="#9AA0A4" strokeWidth={10} />
		<rect x={-320} y={-440} width={130} height={20} rx={6} fill="#E6E9EB" stroke={C.ink} strokeWidth={3} />
	</g>
);

/** Clinic, front view. Everything behind the people; draw people after it. */
export const ClinicRoom: React.FC<{min: number; spin?: number; calFlip?: number}> = ({min, spin, calFlip}) => (
	<g>
		<Wall beamFrom={1000} />
		<g filter="url(#ct-depth)">
			<Clock x={250} y={250} r={92} min={min} spin={spin} />
			<ToothPoster x={70} y={420} />
			<WallCalendar x={330} y={440} flip={calFlip} />
			<PendantLamp x={560} y={120} />
			{/* back counter with cabinets on the right */}
			<rect x={560} y={1060} width={540} height={36} fill="#F2EDE4" stroke={C.propLine} strokeWidth={3} />
			<rect x={570} y={1096} width={520} height={300} fill="#D8C2A4" stroke={C.propLine} strokeWidth={3} />
			<path d="M700 1096 V1396 M830 1096 V1396 M960 1096 V1396" stroke={C.propLine} strokeWidth={3} />
			{[640, 770, 900, 1030].map((x) => <rect key={x} x={x - 4} y={1130} width={8} height={40} rx={4} fill="#8A7B68" />)}
			<rect x={600} y={960} width={60} height={100} rx={8} fill="#9AC6D2" stroke={C.propLine} strokeWidth={3} />
			<rect x={680} y={1000} width={90} height={60} rx={6} fill="#FBF6EA" stroke={C.propLine} strokeWidth={3} />
			<rect x={760} y={460} width={260} height={180} rx={8} fill="#E8F1F3" stroke={C.propLine} strokeWidth={4} />
			<path d="M780 480 h220 v140 h-220 Z" fill="#CFE5EA" />
			<path d="M890 480 V620 M780 550 H1000" stroke="#FBF6EA" strokeWidth={8} />
			<Plant x={110} y={1380} s={1.1} />
			{/* outside the vertical frame: window, certificate and waiting chairs (left); door, picture, cabinet (right) */}
			<SideWindow x={-860} y={330} />
			<rect x={-360} y={420} width={220} height={170} fill="#B88A5A" stroke={C.propLine} strokeWidth={4} />
			<rect x={-344} y={436} width={188} height={138} fill="#FBF6EA" />
			<path d="M-320 470 h140 M-310 500 h120 M-300 530 h100" stroke="#B9A88E" strokeWidth={6} />
			<circle cx={-250} cy={556} r={12} fill={C.gold} />
			{[-940, -700].map((x) => (
				<g key={x}>
					<rect x={x} y={1220} width={190} height={120} rx={24} fill="#5E8F96" stroke={C.ink} strokeWidth={4} />
					<rect x={x - 10} y={1330} width={210} height={50} rx={16} fill="#6E9FA6" stroke={C.ink} strokeWidth={4} />
					<rect x={x + 20} y={1380} width={14} height={60} fill="#8A8F93" />
					<rect x={x + 156} y={1380} width={14} height={60} fill="#8A8F93" />
				</g>
			))}
			<Plant x={-260} y={1380} s={1.3} />
			<rect x={1260} y={640} width={300} height={800} rx={6} fill="#A8693A" stroke={C.propLine} strokeWidth={4} />
			<rect x={1300} y={690} width={220} height={260} rx={4} fill="#CFE5EA" stroke={C.propLine} strokeWidth={3} />
			<circle cx={1520} cy={1060} r={14} fill="#E3C27A" stroke={C.propLine} strokeWidth={3} />
			<rect x={1680} y={420} width={200} height={240} fill="#B88A5A" stroke={C.propLine} strokeWidth={4} />
			<rect x={1696} y={436} width={168} height={208} fill="#DDEFF3" />
			<path transform="translate(1780 540) scale(1.1)" d="M-30 -36 C -16 -44 -6 -34 0 -34 C 6 -34 16 -44 30 -36 C 44 -26 38 0 30 14 C 26 24 26 44 16 44 C 8 44 8 20 0 20 C -8 20 -8 44 -16 44 C -26 44 -26 24 -30 14 C -38 0 -44 -26 -30 -36 Z" fill="#fff" stroke={C.propLine} strokeWidth={3} />
			<rect x={1660} y={1100} width={360} height={340} fill="#D8C2A4" stroke={C.propLine} strokeWidth={3} />
			<rect x={1650} y={1080} width={380} height={28} fill="#F2EDE4" stroke={C.propLine} strokeWidth={3} />
			<path d="M1840 1108 V1440" stroke={C.propLine} strokeWidth={3} />
			<Plant x={2150} y={1380} s={1.3} />
		</g>
		{/* floor */}
		<rect x={-1400} y={1440} width={3900} height={480} fill="#CDB394" />
		<path d="M-1400 1560 H2500 M-1400 1700 H2500 M-1400 1860 H2500 M-820 1440 L-1060 1920 M-480 1440 L-640 1920 M-140 1440 L-220 1920 M200 1440 L120 1920 M540 1440 V1920 M880 1440 L960 1920 M1220 1440 L1300 1920 M1560 1440 L1720 1920 M1900 1440 L2140 1920" stroke="#BFA483" strokeWidth={3} />
		<rect x={-1400} y={1430} width={3900} height={14} fill="#B89A78" />
		<DentalChair x={760} y={1500} />
	</g>
);

const SideWindow: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<rect x={x} y={y} width={360} height={460} rx={6} fill="#CFE5EA" stroke={C.propLine} strokeWidth={6} />
		<rect x={x + 20} y={y + 20} width={320} height={420} fill="#DDEFF3" />
		{Array.from({length: 9}, (_, i) => <rect key={i} x={x + 20} y={y + 26 + i * 40} width={320} height={22} fill="#F4EBDD" stroke="#D9CBB3" strokeWidth={2} />)}
		<rect x={x - 20} y={y + 456} width={400} height={20} fill="#E9DCC6" stroke={C.propLine} strokeWidth={3} />
	</g>
);

const FloorLamp: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<ellipse cx={x} cy={y - 560} rx={150} ry={90} fill="#FFE6B0" opacity={0.35} filter="url(#ct-soft)" />
		<rect x={x - 6} y={y - 520} width={12} height={520} fill="#5D6266" />
		<path d={`M${x - 80} ${y - 520} L${x - 50} ${y - 640} L${x + 50} ${y - 640} L${x + 80} ${y - 520} Z`} fill="#F2E3C4" stroke={C.propLine} strokeWidth={3} />
	</g>
);
