// Floating cards (style.md §6): bigger symbols that carry a few words. Generic: no real logos or app looks.
// All pop like a symbol (0 → 1.12 → 1 over `k`), drawn in screen space, white with an ink outline.
import React from 'react';
import {FACE} from './fonts';
import {C} from './palette';

const popScale = (k: number) => (k < 0.6 ? (k / 0.6) * 1.12 : 1.12 - ((k - 0.6) / 0.4) * 0.12);
const Pop: React.FC<{x: number; y: number; k: number; s?: number; a?: number; children: React.ReactNode}> = ({x, y, k, s = 1, a = 0, children}) =>
	k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * popScale(Math.min(1, k))})`}>{children}</g>;

const Txt: React.FC<{x?: number; y?: number; size: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; w?: number; children: React.ReactNode}> = ({x = 0, y = 0, size, fill = C.ink, anchor = 'middle', w = 900, children}) => (
	<text x={x} y={y} dy="0.35em" textAnchor={anchor} direction="rtl" fontFamily={FACE} fontWeight={900} fontSize={size} fill={fill}>
		{children}
	</text>
);

const Magnifier: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#6F7880" strokeWidth={6} strokeLinecap="round">
		<circle cx={-4} cy={-4} r={14} />
		<path d="M7 7 L18 18" />
	</g>
);

/** search bar; `typed` 0..1 shows the query letter by letter */
export const SearchBar: React.FC<{x: number; y: number; k: number; text: string; typed?: number; s?: number}> = ({x, y, k, text, typed = 1, s = 1}) => (
	<Pop x={x} y={y} k={k} s={s}>
		<rect x={-250} y={-48} width={500} height={96} rx={48} fill="#fff" stroke={C.ink} strokeWidth={5} />
		<Magnifier x={-196} y={2} />
		<Txt x={210} size={40} anchor="start">{text.slice(0, Math.round(text.length * typed))}</Txt>
		{typed < 1 && <rect x={210 - 22 * Math.round(text.length * typed)} y={-24} width={4} height={48} fill={C.ink} />}
	</Pop>
);

/** one search result: thumbnail, title, stars; `rank` badge; `mark` ✓ / ✗ */
export const ResultCard: React.FC<{x: number; y: number; k: number; title: string; rank?: string; stars?: number; mark?: 'ok' | 'no'; empty?: boolean; s?: number; a?: number}> = ({
	x, y, k, title, rank, stars = 0, mark, empty, s = 1, a = 0,
}) => (
	<Pop x={x} y={y} k={k} s={s} a={a}>
		<rect x={-230} y={-70} width={460} height={140} rx={24} fill="#fff" stroke={C.ink} strokeWidth={5} />
		{empty ? (
			<>
				<Magnifier x={150} y={0} s={1.6} />
				<Txt x={90} size={40} anchor="start" fill="#8A8F96">٠ نتائج</Txt>
			</>
		) : (
			<>
				<rect x={110} y={-46} width={92} height={92} rx={18} fill="#DDEFF3" stroke="#5E8F96" strokeWidth={4} />
				<path transform="translate(156 2) scale(0.8)" d="M-30 -36 C -16 -44 -6 -34 0 -34 C 6 -34 16 -44 30 -36 C 44 -26 38 0 30 14 C 26 24 26 44 16 44 C 8 44 8 20 0 20 C -8 20 -8 44 -16 44 C -26 44 -26 24 -30 14 C -38 0 -44 -26 -30 -36 Z" fill="#fff" stroke="#5E8F96" strokeWidth={4} />
				<Txt x={86} y={-20} size={34} anchor="start">{title}</Txt>
				{Array.from({length: 5}, (_, i) => (
					<path key={i} transform={`translate(${70 - i * 34} 30) scale(0.55)`} d="M0 -26 L7.6 -8 L26 -8 L11 4 L17 23 L0 12 L-17 23 L-11 4 L-26 -8 L-7.6 -8 Z" fill={i < stars ? C.gold : '#E2DDD3'} stroke="#B47F12" strokeWidth={3} strokeLinejoin="round" />
				))}
			</>
		)}
		{rank && (
			<g transform="translate(220 -66)">
				<circle r={30} fill={C.blue} stroke={C.ink} strokeWidth={4} />
				<Txt size={34} fill="#fff">{rank}</Txt>
			</g>
		)}
		{mark && (
			<g transform="translate(-220 -60)">
				<circle r={34} fill="#fff" stroke={C.ink} strokeWidth={4} />
				<path d={mark === 'ok' ? 'M-14 0 L-4 10 L15 -11' : 'M-12 -12 L12 12 M12 -12 L-12 12'} fill="none" stroke={mark === 'ok' ? C.green : C.red} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
			</g>
		)}
	</Pop>
);

/** fingerprint badge (the "digital footprint") */
export const Fingerprint: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={40} fill="#fff" stroke={C.ink} strokeWidth={4} />
		<g fill="none" stroke="#2F9C95" strokeWidth={4} strokeLinecap="round">
			{[8, 15, 22].map((r) => <path key={r} d={`M${-r} ${r * 0.6} A ${r} ${r * 1.15} 0 1 1 ${r} ${r * 0.6}`} />)}
			<path d="M0 -4 V14" />
		</g>
	</g>
);

/** a website in a browser frame: header, picture, title, «احجز» button; `own` = the hero's own site (teal) */
export const WebCard: React.FC<{x: number; y: number; k: number; title: string; s?: number; fp?: number; own?: boolean; press?: number; checks?: number; a?: number}> = ({
	x, y, k, title, s = 1, fp = 0, own, press = 0, checks = 0, a = 0,
}) => {
	const hue = own ? '#2F9C95' : '#5C7891';
	return (
		<Pop x={x} y={y} k={k} s={s} a={a}>
			<rect x={-210} y={-260} width={420} height={520} rx={26} fill="#fff" stroke={C.ink} strokeWidth={6} />
			<path d="M-204 -200 H204" stroke={C.ink} strokeWidth={4} />
			{[0, 1, 2].map((i) => <circle key={i} cx={170 - i * 30} cy={-230} r={9} fill={['#E5483D', '#F4B731', '#34A853'][i]} />)}
			<rect x={-180} y={-180} width={360} height={170} rx={14} fill={hue} opacity={0.25} />
			<path transform="translate(0 -96) scale(1.1)" d="M-30 -36 C -16 -44 -6 -34 0 -34 C 6 -34 16 -44 30 -36 C 44 -26 38 0 30 14 C 26 24 26 44 16 44 C 8 44 8 20 0 20 C -8 20 -8 44 -16 44 C -26 44 -26 24 -30 14 C -38 0 -44 -26 -30 -36 Z" fill="#fff" stroke={hue} strokeWidth={4} />
			<Txt y={36} size={40}>{title}</Txt>
			<path d="M-140 86 H140 M-110 116 H110" stroke="#D5D9DD" strokeWidth={10} strokeLinecap="round" />
			<g transform={`translate(0 ${190 + press * 6}) scale(${1 - press * 0.06})`}>
				<rect x={-130} y={-38} width={260} height={76} rx={38} fill={C.green} stroke={C.ink} strokeWidth={4} />
				<Txt size={38} fill="#fff">احجز</Txt>
			</g>
			{fp > 0 && <g transform={`scale(${popScale(Math.min(1, fp))})`}><Fingerprint x={-196} y={-246} s={1.3} /></g>}
			{Array.from({length: checks}, (_, i) => (
				<g key={i} transform={`translate(${150 - (i % 4) * 70} ${-40 - Math.floor(i / 4) * 70})`}>
					<circle r={26} fill={C.green} stroke="#fff" strokeWidth={4} />
					<path d="M-10 0 L-3 8 L11 -8" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
				</g>
			))}
		</Pop>
	);
};

/** price tag: a gold label with the price in big type */
export const PriceTag: React.FC<{x: number; y: number; k: number; text: string; s?: number; a?: number}> = ({x, y, k, text, s = 1, a = -4}) => (
	<Pop x={x} y={y} k={k} s={s} a={a}>
		<path d="M-210 -70 H170 L230 0 L170 70 H-210 Q-230 70 -230 50 V-50 Q-230 -70 -210 -70 Z" fill={C.gold} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
		<circle cx={180} cy={0} r={12} fill="#fff" stroke={C.ink} strokeWidth={4} />
		<Txt x={-20} size={84}>{text}</Txt>
	</Pop>
);
