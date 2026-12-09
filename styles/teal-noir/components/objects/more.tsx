// Teal Noir hero objects, part 2 (style.md §6): the motion-phase objects of the pilot.
// Same rules as index.tsx: a 700 × 700 box, gray / glass / silver bodies, the meaningful part teal.
import React from 'react';
import {interpolate} from 'remotion';
import {C, FACE} from '../tokens';
import {easeOut} from '../Type';
import {ICONS} from './ui';
import {Defs, ObjProps, Phone, Ripple, Shadow, Site, backOut, clamp, prog} from './index';

const TOOTH =
	'M30 12 C18 12 10 22 10 36 C10 52 18 60 22 74 C25 86 28 94 34 94 C41 94 41 76 50 76 C59 76 59 94 66 94 C72 94 75 86 78 74 C82 60 90 52 90 36 C90 22 82 12 70 12 C62 12 57 17 50 17 C43 17 38 12 30 12 Z';
const CHAIR = 'M20 18 L33 18 L41 56 L78 56 C84 56 88 60 88 66 L88 73 L37 73 C31 73 27 69 26 64 Z M46 73 L46 86 L32 92 L74 92 L60 86 L60 73 Z';
const eio = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** An icon from ui.tsx drawn at (x, y) with size s (its 100 box). */
const Icon: React.FC<{name: string; x: number; y: number; s: number; c?: string}> = ({name, x, y, s, c = C.teal}) => {
	const I = ICONS[name];
	return (
		<g transform={`translate(${x} ${y}) scale(${s / 100})`}>
			<I c={c} />
		</g>
	);
};

/** A plain gray browser card (the "same as everyone" site). */
const GrayCard: React.FC<{u: string; w: number; h: number}> = ({u, w, h}) => (
	<g>
		<rect x={0} y={0} width={w} height={h} rx={20} fill="#353B41" />
		<rect x={0} y={0} width={w} height={h} rx={20} fill={`url(#${u}-glass)`} stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={2} />
		<path d={`M20 0 H${w - 20} A20 20 0 0 1 ${w} 20 V40 H0 V20 A20 20 0 0 1 20 0 Z`} fill="#2A2F34" />
		{[0, 1, 2].map((k) => (
			<circle key={k} cx={22 + k * 20} cy={20} r={6} fill="#5A6268" />
		))}
		<rect x={18} y={56} width={w - 36} height={h * 0.36} rx={10} fill={`url(#${u}-photo)`} />
		<rect x={18} y={56} width={w - 36} height={h * 0.36} rx={10} fill={`url(#${u}-dots)`} opacity={0.35} />
		{[0, 1, 2, 3].map((k) => (
			<rect key={k} x={18 + (k % 2) * 30} y={70 + h * 0.36 + k * 20} width={w - 36 - (k % 2) * 30} height={9} rx={4.5} fill="#7B848B" opacity={0.75} />
		))}
		<rect x={w * 0.25} y={h - 46} width={w * 0.5} height={28} rx={14} fill="#59626A" />
	</g>
);

// ── S02: the lit phone gets cinema letterbox bars; a clapperboard claps on `clapAt` ──
export const CinemaPhone: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const bars = easeOut((t - 0.15) / 0.7);
	const clapAt = at.clapAt ?? 1.5;
	const open = interpolate(t, [0, clapAt - 0.12, clapAt], [-30, -30, 0], clamp);
	const bump = Math.max(0, Math.sin(Math.PI * interpolate(t, [clapAt, clapAt + 0.2], [0, 1], clamp)));
	const x = 250;
	const y = 20;
	const w = 290;
	const h = 580;
	const stripes = (len: number) =>
		Array.from({length: 6}, (_, k) => <path key={k} d={`M${k * (len / 6)} 0 h${len / 12} l-18 38 h-${len / 12} Z`} transform="translate(18 0)" fill={k % 2 ? '#E9EDF0' : C.teal} />);
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={420} cy={640} rx={220} ry={30} />
			<ellipse cx={400} cy={310} rx={220} ry={280} fill={C.teal} opacity={0.3} filter={`url(#${uid}-blur40)`} />
			<Phone u={uid} x={x} y={y} w={w} h={h} rot={-6} lit={1}>
				<Site u={uid} x={x + 14} y={y + 50} w={w - 28} h={h - 60} p={2} brand={brand} />
				<rect x={x + 14} y={y + 14} width={w - 28} height={(h - 28) * 0.2 * bars} fill="#000" />
				<rect x={x + 14} y={y + h - 14 - (h - 28) * 0.2 * bars} width={w - 28} height={(h - 28) * 0.2 * bars} fill="#000" />
			</Phone>
			{/* clapperboard */}
			<g transform={`translate(70 ${420 - bump * 10}) rotate(-8)`}>
				<rect x={10} y={56} width={270} height={160} rx={12} fill="#000" opacity={0.5} filter={`url(#${uid}-blur20)`} />
				<rect x={0} y={40} width={270} height={160} rx={12} fill="#2B3237" />
				<rect x={0} y={40} width={270} height={160} rx={12} fill={`url(#${uid}-glass)`} stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={2} />
				<g transform="translate(0 40)">
					<rect x={0} y={0} width={270} height={38} fill="#20252A" />
					{stripes(270)}
				</g>
				<rect x={24} y={104} width={150} height={12} rx={6} fill="#8A9298" />
				<rect x={24} y={132} width={210} height={12} rx={6} fill="#8A9298" />
				<rect x={24} y={160} width={110} height={12} rx={6} fill={C.teal} />
				<g transform={`rotate(${open} 0 40)`}>
					<rect x={0} y={0} width={270} height={38} rx={6} fill="#20252A" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={2} />
					{stripes(270)}
				</g>
				<circle cx={8} cy={40} r={9} fill={C.silverLight} />
			</g>
			<Ripple x={330} y={440} t={t} at={clapAt} max={120} />
		</svg>
	);
};

// ── S03: three identical gray sites fan out; on `snapAt` they snap into one stack ──
export const SameSites: React.FC<ObjProps> = ({t, at, uid}) => {
	const snap = prog(t, at.snapAt, 0.5);
	const fan = easeOut((t - 0.1) / 0.6);
	const W = 300;
	const H = 410;
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={370} cy={600} rx={280} ry={30} />
			{[0, 2, 1].map((k) => {
				const d = k - 1;
				const cx = interpolate(snap, [0, 1], [350 + d * 215 * fan, 350 + d * 16]);
				const cy = interpolate(snap, [0, 1], [330 + Math.abs(d) * 20, 330 + d * 14]);
				const rot = interpolate(snap, [0, 1], [d * 10 * fan, d * 2]);
				return (
					<g key={k} transform={`translate(${cx} ${cy}) rotate(${rot}) translate(${-W / 2} ${-H / 2})`}>
						<rect x={8} y={14} width={W} height={H} rx={20} fill="#000" opacity={0.4} filter={`url(#${uid}-blur20)`} />
						<GrayCard u={uid} w={W} h={H} />
					</g>
				);
			})}
		</svg>
	);
};

// ── S04: a static page; a pause mark on the photo at `pauseAt`; text piles up on `pileAt` ──
export const StaticPage: React.FC<ObjProps> = ({t, at, uid}) => {
	const pause = backOut(prog(t, at.pauseAt, 0.35));
	const pile = prog(t, at.pileAt, 0.8);
	const n = 3 + Math.floor(11 * pile);
	const x0 = 110;
	const y0 = 30;
	const W = 480;
	const H = 520;
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={370} cy={600} rx={250} ry={28} />
			<g transform={`translate(${x0} ${y0})`}>
				<rect x={0} y={0} width={W} height={H} rx={24} fill="#353B41" />
				<rect x={0} y={0} width={W} height={H} rx={24} fill={`url(#${uid}-glass)`} stroke="#FFFFFF" strokeOpacity={0.28} strokeWidth={2} />
				<path d={`M24 0 H${W - 24} A24 24 0 0 1 ${W} 24 V58 H0 V24 A24 24 0 0 1 24 0 Z`} fill="#2A2F34" />
				{[0, 1, 2].map((k) => (
					<circle key={k} cx={34 + k * 28} cy={29} r={10} fill="#5A6268" />
				))}
				<rect x={26} y={80} width={W - 52} height={200} rx={14} fill={`url(#${uid}-photo)`} />
				<path d={`M26 244 L140 168 L220 226 L304 150 L${W - 26} 244 V266 A14 14 0 0 1 ${W - 40} 280 H40 A14 14 0 0 1 26 266 Z`} fill="#3E454B" />
				<circle cx={360} cy={132} r={24} fill="#D7DCE0" />
				<rect x={26} y={80} width={W - 52} height={200} rx={14} fill={`url(#${uid}-dots)`} opacity={0.35} />
				<g transform={`translate(${W / 2} 180) scale(${pause})`}>
					<circle r={52} fill={C.teal} opacity={0.5} filter={`url(#${uid}-blur20)`} />
					<circle r={44} fill={C.teal} />
					<rect x={-16} y={-20} width={11} height={40} rx={3} fill={C.onTeal} />
					<rect x={5} y={-20} width={11} height={40} rx={3} fill={C.onTeal} />
				</g>
			</g>
			{/* the wall of text spills past the page */}
			{Array.from({length: n}, (_, k) => {
				const y = y0 + 304 + k * 24;
				const fresh = k >= 3 ? easeOut((pile * 11 - (k - 3)) / 1.2) : 1;
				return <rect key={k} x={x0 + 26 + (k % 3) * 20} y={y} width={W - 52 - (k % 3) * 20 - (k % 4 === 3 ? 120 : 0)} height={11} rx={5.5} fill="#8A9298" opacity={(y > y0 + H - 14 ? 0.55 : 0.8) * fresh} />;
			})}
		</svg>
	);
};

// ── S07: shot after shot: the phone's hero frame changes on `shot1` and `shot2`, with a frame counter ──
export const ShotByShot: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const shots = [0, at.shot1 ?? 1, at.shot2 ?? 2];
	const x = 220;
	const y = 30;
	const w = 300;
	const h = 600;
	const sx = x + 28;
	const sw = w - 56;
	const hy = y + 120;
	const hh = 250;
	const frame = (k: number) => {
		const glyph = k === 1 ? CHAIR : TOOTH;
		return (
			<g>
				<rect x={sx} y={0} width={sw} height={hh} rx={18} fill={`url(#${uid}-hero)`} />
				<ellipse cx={sx + sw / 2} cy={hh * 0.55} rx={sw * 0.34} ry={hh * 0.3} fill={C.teal} opacity={0.5} filter={`url(#${uid}-blur20)`} />
				{k === 2 ? (
					<g>
						<path d={`M${sx + sw * 0.25} ${hh * 0.45} Q${sx + sw / 2} ${hh * 0.85} ${sx + sw * 0.75} ${hh * 0.45}`} fill="none" stroke="#E9FBFA" strokeWidth={16} strokeLinecap="round" />
						<path d={`M${sx + sw * 0.72} ${hh * 0.15} l8 18 l18 8 l-18 8 l-8 18 l-8 -18 l-18 -8 l18 -8 Z`} fill={C.tealLit} />
					</g>
				) : (
					<g transform={`translate(${sx + sw / 2 - 60} ${hh * 0.2}) scale(1.2)`}>
						<path d={glyph} fill="#E9FBFA" opacity={0.92} />
					</g>
				)}
				<rect x={sx} y={0} width={sw} height={12} fill="#000" opacity={0.6} />
				<rect x={sx} y={hh - 12} width={sw} height={12} fill="#000" opacity={0.6} />
			</g>
		);
	};
	let cur = 0;
	shots.forEach((s, k) => {
		if (t >= s) cur = k;
	});
	const q = cur === 0 ? 1 : easeOut((t - shots[cur]) / 0.35);
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={400} cy={650} rx={210} ry={30} />
			<ellipse cx={370} cy={330} rx={220} ry={290} fill={C.teal} opacity={0.28} filter={`url(#${uid}-blur40)`} />
			<Phone u={uid} x={x} y={y} w={w} h={h} rot={-5} lit={1}>
				<Site u={uid} x={x + 14} y={y + 50} w={w - 28} h={h - 60} p={2} brand={brand} />
				<rect x={sx - 4} y={hy - 4} width={sw + 8} height={hh + 8} fill={C.screen} />
				<clipPath id={`${uid}-hero-clip`}>
					<rect x={sx} y={hy} width={sw} height={hh} rx={18} />
				</clipPath>
				<g clipPath={`url(#${uid}-hero-clip)`}>
					{cur > 0 && <g transform={`translate(0 ${hy - q * hh * 0.4})`} opacity={1 - q}>{frame(cur - 1)}</g>}
					<g transform={`translate(0 ${hy + (1 - q) * hh})`}>{frame(cur)}</g>
				</g>
			</Phone>
			{/* frame counter chip */}
			<g transform={`translate(60 140) scale(${backOut(easeOut((t - 0.3) / 0.35))})`}>
				<rect x={0} y={0} width={150} height={74} rx={18} fill="#2B3237" stroke={C.teal} strokeWidth={3} />
				<circle cx={34} cy={37} r={12} fill={C.teal} />
				<text x={110} y={50} textAnchor="middle" fontFamily={FACE.ui.family} fontWeight={800} fontSize={38} fill={C.text}>
					{`0${cur + 1}`}
				</text>
			</g>
		</svg>
	);
};

// ── S08: the site; the address card pops out on `addrAt`, the phone-number card on `numAt` ──
export const ContactCards: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const x = 340;
	const y = 40;
	const w = 290;
	const h = 590;
	const card = (p: number, cx: number, cy: number, icon: string, digits: boolean) => {
		const s = backOut(p);
		return (
			<g transform={`translate(${interpolate(p, [0, 1], [x + 60, cx])} ${interpolate(p, [0, 1], [cy + 40, cy])}) scale(${s})`} opacity={Math.min(1, p * 3)}>
				<rect x={10} y={18} width={300} height={120} rx={24} fill="#000" opacity={0.45} filter={`url(#${uid}-blur20)`} />
				<rect x={0} y={0} width={300} height={120} rx={24} fill="#262C31" />
				<rect x={0} y={0} width={300} height={120} rx={24} fill={`url(#${uid}-glass)`} stroke={C.tealLit} strokeOpacity={0.6} strokeWidth={2.5} />
				<Icon name={icon} x={206} y={22} s={76} />
				{digits ? (
					<g>
						{[0, 1, 2, 3].map((k) => (
							<rect key={k} x={24 + k * 42} y={36} width={32} height={20} rx={6} fill={C.teal} />
						))}
						<rect x={24} y={72} width={150} height={12} rx={6} fill="#8A9298" />
					</g>
				) : (
					<g>
						<rect x={24} y={36} width={160} height={18} rx={9} fill={C.text} />
						<rect x={54} y={70} width={130} height={12} rx={6} fill="#8A9298" />
					</g>
				)}
			</g>
		);
	};
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={510} cy={665} rx={180} ry={28} />
			<ellipse cx={480} cy={330} rx={190} ry={280} fill={C.teal} opacity={0.25} filter={`url(#${uid}-blur40)`} />
			<Phone u={uid} x={x} y={y} w={w} h={h} rot={4} lit={1}>
				<Site u={uid} x={x + 14} y={y + 50} w={w - 28} h={h - 60} p={2} brand={brand} named />
			</Phone>
			{card(prog(t, at.addrAt, 0.45), 20, 150, 'pin', false)}
			{card(prog(t, at.numAt, 0.45), 50, 330, 'handset', true)}
		</svg>
	);
};

// ── S10: a halftone patient on a pale plinth; a glass shield's check lights on `trustAt` ──
export const TrustBadge: React.FC<ObjProps> = ({t, at, uid}) => {
	const trust = prog(t, at.trustAt, 0.4);
	const stars = backOut(prog(t, (at.trustAt ?? 1) + 0.35, 0.4));
	const shield = 'M0 -100 L80 -70 C80 10 50 60 0 100 C-50 60 -80 10 -80 -70 Z';
	const bust = 'M120 540 C120 430 180 390 270 390 C360 390 420 430 420 540 Z';
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={360} cy={620} rx={290} ry={34} />
			{/* plinth */}
			<path d="M60 590 L520 590 L620 510 L160 510 Z" fill="#C9D3D6" />
			<path d="M60 590 L520 590 L520 612 L60 612 Z" fill="#8F9A9F" />
			<path d="M520 590 L620 510 L620 532 L520 612 Z" fill="#6F7A80" />
			{/* halftone bust with a white sticker outline */}
			<g>
				<path d={bust} fill="none" stroke="#FFFFFF" strokeWidth={18} strokeLinejoin="round" />
				<circle cx={270} cy={265} r={92} fill="none" stroke="#FFFFFF" strokeWidth={18} />
				<rect x={232} y={330} width={76} height={80} fill="#FFFFFF" />
				<path d={bust} fill={`url(#${uid}-photo)`} />
				<rect x={240} y={330} width={60} height={76} fill="#7F878D" />
				<circle cx={270} cy={265} r={92} fill={`url(#${uid}-photo)`} />
				<path d={bust} fill={`url(#${uid}-dots)`} opacity={0.5} />
				<circle cx={270} cy={265} r={92} fill={`url(#${uid}-dots)`} opacity={0.42} />
			</g>
			{/* glass shield, teal check */}
			<g transform="translate(515 260)">
				<path d={shield} fill={C.teal} opacity={0.55 * trust} filter={`url(#${uid}-blur40)`} />
				<path d={shield} fill="#2B3237" />
				<path d={shield} fill={`url(#${uid}-glass)`} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={3} />
				<path d="M-36 2 L-10 28 L40 -28" fill="none" stroke={trust > 0 ? C.tealLit : '#6E777E'} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" filter={trust > 0 ? `url(#${uid}-glow)` : undefined} />
			</g>
			<Ripple x={515} y={260} t={t} at={at.trustAt ?? 99} max={140} />
			{/* star rating chip */}
			<g transform={`translate(515 420) scale(${stars})`}>
				<rect x={-110} y={-26} width={220} height={52} rx={26} fill="#262C31" stroke={C.teal} strokeWidth={2.5} />
				{[0, 1, 2, 3, 4].map((k) => (
					<path key={k} transform={`translate(${-80 + k * 40} 0) scale(0.2)`} d="M0 -50 L14 -16 L50 -15 L22 8 L31 44 L0 24 L-31 44 L-22 8 L-50 -15 L-14 -16 Z" fill={C.teal} />
				))}
			</g>
		</svg>
	);
};

// ── S11: the phone with a glowing teal sphere turns to face the camera on `faceAt` ──
export const PhoneSphere: React.FC<ObjProps> = ({t, at, uid}) => {
	const face = prog(t, at.faceAt, 0.5);
	const pulse = 1 + 0.04 * Math.sin(t * 5);
	const x = 205;
	const y = 40;
	const w = 290;
	const h = 590;
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<radialGradient id={`${uid}-sph`} cx="0.38" cy="0.32" r="0.75">
				<stop offset="0" stopColor="#D9FFFB" />
				<stop offset="0.35" stopColor={C.tealLit} />
				<stop offset="0.8" stopColor={C.teal} />
				<stop offset="1" stopColor={C.tealDeep} />
			</radialGradient>
			<Shadow u={uid} cx={380} cy={665} rx={200} ry={30} />
			<ellipse cx={350} cy={335} rx={240} ry={300} fill={C.teal} opacity={0.25 + 0.2 * face} filter={`url(#${uid}-blur40)`} />
			<g transform={`translate(350 335) rotate(${interpolate(face, [0, 1], [-16, 0])}) scale(${interpolate(face, [0, 1], [0.8, 1])} ${interpolate(face, [0, 1], [0.95, 1])}) translate(-350 -335)`}>
				<Phone u={uid} x={x} y={y} w={w} h={h} rot={0} lit={0}>
					<circle cx={350} cy={335} r={120 * pulse} fill={C.teal} opacity={0.5} filter={`url(#${uid}-blur20)`} />
					<circle cx={350} cy={335} r={92 * pulse} fill={`url(#${uid}-sph)`} />
				</Phone>
			</g>
		</svg>
	);
};

// ── S13: a paper plane flies from the phone to three clinic cards, landing on `landAt` ──
export const ShareSend: React.FC<ObjProps> = ({t, at, uid, brand}) => {
	const landAt = at.landAt ?? 2;
	const q = eio(interpolate(t, [landAt - 1.0, landAt], [0, 1], clamp));
	const P0 = {x: 520, y: 400};
	const P1 = {x: 470, y: 90};
	const P2 = {x: 230, y: 330};
	const bx = (1 - q) * (1 - q) * P0.x + 2 * (1 - q) * q * P1.x + q * q * P2.x;
	const by = (1 - q) * (1 - q) * P0.y + 2 * (1 - q) * q * P1.y + q * q * P2.y;
	const dx = 2 * (1 - q) * (P1.x - P0.x) + 2 * q * (P2.x - P1.x);
	const dy = 2 * (1 - q) * (P1.y - P0.y) + 2 * q * (P2.y - P1.y);
	const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
	const Mark = brand?.Mark;
	const cards = [
		{x: 40, y: 90, lit: landAt + 0.18},
		{x: 80, y: 270, lit: landAt},
		{x: 40, y: 450, lit: landAt + 0.32},
	];
	return (
		<svg width="100%" height="100%" viewBox="0 0 700 700" style={{overflow: 'visible'}}>
			<Defs u={uid} />
			<Shadow u={uid} cx={560} cy={680} rx={130} ry={22} />
			<Phone u={uid} x={455} y={340} w={190} h={330} rot={8} lit={1}>
				<Site u={uid} x={469} y={380} w={162} h={290} p={2} brand={brand} />
			</Phone>
			{cards.map((c, k) => {
				const lit = prog(t, c.lit, 0.35);
				return (
					<g key={k} transform={`translate(${c.x} ${c.y}) scale(${1 + 0.06 * Math.sin(Math.PI * lit)})`}>
						<rect x={10} y={16} width={260} height={130} rx={24} fill="#000" opacity={0.4} filter={`url(#${uid}-blur20)`} />
						{lit > 0 && <rect x={0} y={0} width={260} height={130} rx={24} fill={C.teal} opacity={0.4 * lit} filter={`url(#${uid}-blur20)`} />}
						<rect x={0} y={0} width={260} height={130} rx={24} fill="#262C31" />
						<rect x={0} y={0} width={260} height={130} rx={24} fill={`url(#${uid}-glass)`} stroke={lit > 0 ? C.tealLit : '#FFFFFF'} strokeOpacity={lit > 0 ? 0.9 : 0.3} strokeWidth={2.5} />
						{Mark ? (
							<foreignObject x={176} y={33} width={64} height={64}>
								<Mark size={64} color={lit > 0 ? C.teal : '#6E777E'} />
							</foreignObject>
						) : null}
						<rect x={24} y={42} width={130} height={16} rx={8} fill={C.text} opacity={0.85} />
						<rect x={54} y={74} width={100} height={11} rx={5.5} fill="#8A9298" />
					</g>
				);
			})}
			{/* dashed trail and the plane */}
			{q > 0 && q < 1 && (
				<path d={`M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`} fill="none" stroke={C.tealLit} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={0.7} pathLength={1} strokeDashoffset={0} style={{clipPath: 'none'}} />
			)}
			{q < 1 && (
				<g transform={`translate(${bx} ${by}) rotate(${ang}) scale(${interpolate(q, [0, 0.15], [0.3, 1], clamp)})`}>
					<path d="M44 0 L-36 -30 L-18 0 L-36 30 Z" fill={C.teal} filter={`url(#${uid}-glow)`} />
					<path d="M44 0 L-18 0 L-36 30 Z" fill={C.tealDeep} />
				</g>
			)}
			<Ripple x={P2.x} y={P2.y} t={t} at={landAt} max={160} />
		</svg>
	);
};
