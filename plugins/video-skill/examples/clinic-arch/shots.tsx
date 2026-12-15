// «ما طلعت بالجواب»: the mint-arch pilot (storyboard v1, approved 2026-12-14). The table is the contract:
// HEADS = the «Headline lines» column (one string per headline), SCENES = one per row, CHAPTERS = the chips.
// Approved end to end (2026-12-15); shipped in the plugin as examples/clinic-arch. Story sounds: STORY at the bottom.
import React from 'react';
import {interpolate} from 'remotion';
import {ChairOnPodium} from '../../styles/mint-arch/components/Chair3D';
import type {Chapter, Ctx, Scene} from '../../styles/mint-arch/components/MintFilm';
import {C} from '../../styles/mint-arch/components/palette';
import {Arch, Avatar, Bubble, Confetti, Cross, type Expr, type Look, Notice, Phone, Pill, Pop, Sparkle, Stamp, T, Tick, Typing} from '../../styles/mint-arch/components/stage';
import captions from './timing/captions.json';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const AR = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

// ---------- cast (storyboard «Cast») ----------
const DR: Look = {hair: 'side', beard: 'trim', top: {kind: 'coat', color: '#2C8C8C'}};
const PT: Look = {hair: 'short', top: {kind: 'tee', color: C.blue}};
const DENTISTS: Look[] = [
	{hair: 'short', beard: 'full', top: {kind: 'coat', color: '#3D7FB8'}},
	{hair: 'hijab', hijab: '#7A6A9E', top: {kind: 'coat', color: '#7A6A9E'}},
	{hair: 'curly', top: {kind: 'coat', color: C.rust}},
	{hair: 'hijab', hijab: '#C2836B', top: {kind: 'coat', color: '#2C8C8C'}},
	{hair: 'bald', beard: 'trim', glasses: true, top: {kind: 'coat', color: C.olive}},
];

// ---------- stage pieces ----------
const ONE = {x: 272, y: 780, w: 536, h: 718}; // one arch (style §2)
const One: React.FC<{look: Look; expr?: Expr; ghost?: number; dashed?: string}> = ({look, expr, ghost, dashed}) => (
	<Arch {...ONE} ghost={ghost} dashed={dashed}>
		<Avatar look={look} expr={expr} x={540} y={ONE.y + ONE.h} s={1.05} />
	</Arch>
);
/** small arch with a bust; (x, y) = top-left */
const Small: React.FC<{x: number; y: number; look: Look; num?: number; expr?: Expr; dashed?: string; w?: number; h?: number}> = ({x, y, look, num, expr, dashed, w = 280, h = 330}) => (
	<Arch x={x} y={y} w={w} h={h} num={num} dashed={dashed} stroke={8}>
		<Avatar look={look} expr={expr} x={x + w / 2} y={y + h} s={w / 400} />
	</Arch>
);
const BIG = {x: 190, y: 620, w: 700, h: 990}; // the hero object's arch
const BigArch: React.FC = () => <Arch {...BIG} />;

// five clinics, RTL reading order: ① top right … ⑤ bottom middle; DR in the free bottom-left slot (04, 10)
const COLS = [720, 400, 80], ROWS = [640, 1060];
const FIVE = DENTISTS.map((look, i) => ({look, x: COLS[i % 3], y: ROWS[Math.floor(i / 3)]}));
const Five: React.FC<{c: Ctx; at: number}> = ({c, at}) => (
	<>
		{FIVE.map((d, i) => (
			<Pop key={i} frame={c.f} at={at + i * 4} x={d.x + 140} y={d.y + 165}>
				<Small x={d.x} y={d.y} look={d.look} num={i + 1} />
			</Pop>
		))}
	</>
);

/** the website card (11, 12, 14): browser frame, clinic header, rows popping on their words */
const SITE = {x: 150, y: 620, w: 780, h: 1020};
const Site: React.FC<{c: Ctx; rows: number[]; owner?: boolean}> = ({c, rows, owner}) => {
	const {x, y, w, h} = SITE;
	const R = x + w - 50; // reading start (right)
	const rowY = [930, 1110, 1290, 1470];
	const row = (i: number, label: string, body: React.ReactNode) => (
		<Pop key={i} frame={c.f} at={rows[i]} x={x + w / 2} y={rowY[i]}>
			<line x1={x + 40} x2={x + w - 40} y1={rowY[i] - 78} y2={rowY[i] - 78} stroke={C.line} strokeWidth={3} />
			<T x={R} y={rowY[i] + 14} size={38} anchor="start">{label}</T>
			<Tick x={R - 210} y={rowY[i]} s={0.9} frame={c.f} at={rows[i] + 4} />
			{body}
		</Pop>
	);
	const chip = (cx: number, cy: number, text: string) => (
		<g key={text}>
			<rect x={cx - 78} y={cy - 32} width={156} height={64} rx={32} fill={C.archTop} stroke={C.accent} strokeWidth={3} />
			<T x={cx} y={cy + 12} size={30} color={C.primary}>{text}</T>
		</g>
	);
	return (
		<g filter="url(#ma-shadow)">
			<rect x={x} y={y} width={w} height={h} rx={40} fill="#fff" />
			<path d={`M ${x} ${y + 40} Q ${x} ${y} ${x + 40} ${y} L ${x + w - 40} ${y} Q ${x + w} ${y} ${x + w} ${y + 40} L ${x + w} ${y + 86} L ${x} ${y + 86} Z`} fill="#F1F5F4" />
			{[0, 1, 2].map((i) => <circle key={i} cx={x + 46 + i * 34} cy={y + 43} r={10} fill={['#F26B6B', '#F5C04E', '#5CCB7E'][i]} />)}
			<rect x={x + 230} y={y + 22} width={420} height={42} rx={21} fill="#fff" />
			<rect x={x + 300} y={y + 38} width={280} height={10} rx={5} fill={C.line} />
			{/* header: tooth mark + name */}
			<circle cx={R - 40} cy={y + 170} r={44} fill={C.primary} />
			<path transform={`translate(${R - 40} ${y + 172}) scale(1.15)`} d="M -26 -20 C -26 -38 -10 -40 0 -31 C 10 -40 26 -38 26 -20 C 26 -4 20 6 18 20 C 16 34 8 36 6 22 L 3 9 C 2 3 -2 3 -3 9 L -6 22 C -8 36 -16 34 -18 20 C -20 6 -26 -4 -26 -20 Z" fill="#fff" />
			<T x={R - 110} y={y + 168} size={44} anchor="start">{owner ? 'عيادتك' : 'عيادة أسنان'}</T>
			<rect x={R - 380} y={y + 190} width={270} height={14} rx={7} fill={C.line} />
			{row(0, 'الخدمات', [chip(x + 120, rowY[0], 'تقويم'), chip(x + 290, rowY[0], 'تنظيف')])}
			{row(1, 'الأطباء', [0, 1].map((k) => (
				<g key={k}>
					<clipPath id={`ma-doc-${k}`}><circle cx={x + 110 + k * 120} cy={rowY[1]} r={48} /></clipPath>
					<circle cx={x + 110 + k * 120} cy={rowY[1]} r={50} fill={C.archTop} />
					<g clipPath={`url(#ma-doc-${k})`}><Avatar look={k ? DENTISTS[1] : DENTISTS[0]} x={x + 110 + k * 120} y={rowY[1] + 62} s={0.3} /></g>
					<circle cx={x + 110 + k * 120} cy={rowY[1]} r={50} fill="none" stroke={C.accent} strokeWidth={4} />
				</g>
			)))}
			{row(2, 'المكان', (
				<g>
					<path d={`M ${x + 110} ${rowY[2] + 40} Q ${x + 66} ${rowY[2] - 4} ${x + 70} ${rowY[2] - 22} A 40 40 0 1 1 ${x + 150} ${rowY[2] - 22} Q ${x + 154} ${rowY[2] - 4} ${x + 110} ${rowY[2] + 40} Z`} fill={C.negative} />
					<circle cx={x + 110} cy={rowY[2] - 24} r={15} fill="#fff" />
					<T x={x + 260} y={rowY[2] + 12} size={34} color={C.muted}>السالمية</T>
				</g>
			))}
			{row(3, 'المواعيد', (
				<g>
					{[0, 1, 2, 3, 4].map((k) => (
						<rect key={k} x={x + 60 + k * 64} y={rowY[3] - 26} width={52} height={52} rx={12} fill={k < 4 ? C.primary : '#fff'} stroke={C.primary} strokeWidth={3} />
					))}
				</g>
			))}
		</g>
	);
};

/** the price card (16) */
const Price: React.FC<{c: Ctx}> = ({c}) => {
	const x = 190, y = 640, w = 700, h = 900;
	const p = interpolate(c.f, [c.w(111), c.w(111) + 18], [0, 1], cl);
	const n = Math.round(750 * (1 - (1 - p) ** 3));
	return (
		<Pop sfx="card" frame={c.f} at={c.f0 + 2} x={540} y={y + h / 2}>
			<g filter="url(#ma-shadow)">
				<rect x={x} y={y} width={w} height={h} rx={44} fill="#fff" />
			</g>
			<T x={540} y={y + 120} size={42} color={C.muted} w={800}>السعر</T>
			{p > 0 ? (
				<>
					<T x={540} y={y + 370} size={200} color={C.primary}>{AR(n)}</T>
					<T x={540} y={y + 460} size={56} color={C.primary}>دينار كويتي</T>
				</>
			) : <T x={540} y={y + 370} size={200} color={C.line}>؟</T>}
			<line x1={x + 60} x2={x + w - 60} y1={y + 540} y2={y + 540} stroke={C.line} strokeWidth={3} />
			<Pop frame={c.f} at={c.w(113)} x={540} y={y + 640}>
				<Pill x={540} y={y + 640} text="دفعة وحدة" color={C.primary} size={44} />
			</Pop>
			<Pop frame={c.f} at={c.w(115)} x={540} y={y + 790}>
				<g>
					<rect x={540 - 230} y={y + 790 - 46} width={460} height={92} rx={46} fill="#fff" stroke={C.ghost} strokeWidth={4} />
					{/* repeat arrows */}
					<g fill="none" stroke={C.muted} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
						<path d={`M ${370} ${y + 778} A 26 26 0 0 1 ${414} ${y + 770}`} />
						<path d={`M ${414} ${y + 802} A 26 26 0 0 1 ${370} ${y + 810}`} />
						<path d={`M ${404} ${y + 758} L ${416} ${y + 770} L ${400} ${y + 778}`} />
						<path d={`M ${380} ${y + 822} L ${368} ${y + 810} L ${384} ${y + 802}`} />
					</g>
					<T x={600} y={y + 804} size={38} color={C.muted} w={800}>اشتراك شهري</T>
				</g>
			</Pop>
			<Cross x={540} y={y + 790} r={60} frame={c.f} at={c.w(116)} w={14} />
		</Pop>
	);
};

/** the end card (19): confetti, a message bubble with «موقع», the private-message chip, DR rising under it */
const EndCard: React.FC<{c: Ctx}> = ({c}) => {
	const bx = 250, by = 800, bw = 580, bh = 300;
	const rise = c.ramp(c.w(132), 10);
	return (
		<>
			<Confetti frame={c.f} at={c.f0} keepOut={[150, 160, 930, 620]} />
			<Pop sfx="chat" frame={c.f} at={c.w(128)} x={540} y={by + bh / 2}>
				<g filter="url(#ma-shadow)">
					<rect x={bx} y={by} width={bw} height={bh} rx={70} fill="#fff" />
					<path d={`M ${bx + bw - 120} ${by + bh - 4} L ${bx + bw - 20} ${by + bh + 60} L ${bx + bw - 60} ${by + bh - 4} Z`} fill="#fff" />
				</g>
				<T x={540} y={by + 205} size={180} color={C.primary}>موقع</T>
			</Pop>
			<Pop frame={c.f} at={c.w(129)} x={540} y={1230}>
				<g filter="url(#ma-shadow-s)">
					<rect x={540 - 175} y={1230 - 38} width={350} height={76} rx={38} fill={C.primary} />
				</g>
				<g transform="translate(410 1230)" fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round">
					<path d="M -20 -4 L 22 -18 L 10 22 L 2 4 Z M 2 4 L 22 -18" />
				</g>
				<T x={575} y={1243} size={36} color="#fff">رسالة خاصة</T>
			</Pop>
			{rise > 0 ? (
				<g opacity={rise} transform={`translate(0 ${60 * (1 - rise)})`}>
					<Arch x={400} y={1330} w={280} h={330} stroke={8}>
						<Avatar look={DR} expr="proud" x={540} y={1660} s={0.7} />
					</Arch>
					<Pop frame={c.f} at={c.w(133)} x={665} y={1370}>
						<circle cx={665} cy={1370} r={36} fill={C.accent} stroke="#fff" strokeWidth={6} />
						<path d="M 650 1371 L 661 1382 L 681 1360" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
					</Pop>
				</g>
			) : null}
		</>
	);
};

// ---------- motion v01: the other scenes ----------
const PH = {x: 290, y: 640, w: 500, h: 1040};
/** spoken word i as written, without quote marks */
const say = (i: number) => captions.words[i].text.replace(/["«»]/g, '');
const fadeIn = (c: Ctx, at: number, d = 6) => c.ramp(at, d);

/** AI chat screen (03, 17): header with the ✨ mark, the patient's question in a green bubble (words on their onsets) */
const Chat: React.FC<{c: Ctx; s: {x: number; y: number; w: number; h: number}; lines: number[][]; full?: boolean; replyAt: number}> = ({c, s, lines, full, replyAt}) => {
	const R = s.x + s.w - 40;
	const shown = (i: number) => full || c.f >= c.w(i);
	return (
		<g>
			<rect x={s.x} y={s.y} width={s.w} height={130} fill="#F4F8F7" />
			<circle cx={R - 30} cy={s.y + 82} r={32} fill="#fff" />
			<Sparkle x={R - 30} y={s.y + 84} s={0.42} />
			<T x={R - 80} y={s.y + 96} size={32} anchor="start">مساعد ذكي</T>
			{full || c.f >= c.w(lines[0][0]) ? <Pop sfx="chat" frame={c.f} at={full ? -99 : c.w(lines[0][0])} x={R - 40} y={s.y + 190 + 56 + lines.length * 52}>
			<Bubble x={s.x + 50} y={s.y + 190} w={s.w - 80} h={56 + lines.length * 52} fill={C.primary} tail={R - 40}>
				{lines.map((ln, li) => (
					<text key={li} x={R - 24} y={s.y + 252 + li * 52} textAnchor="start" direction="rtl" fontFamily="MACairo" fontWeight={900} fontSize={34} fill="#fff">
						{ln.filter(shown).map(say).join(' ')}
					</text>
				))}
			</Bubble>
			</Pop> : null}
			{c.f >= replyAt ? (
				<g opacity={fadeIn(c, replyAt)}>
					<Bubble x={s.x + 30} y={s.y + 330 + lines.length * 52} w={200} h={90} fill="#EEF3F1">
						<Typing x={s.x + 130} y={s.y + 375 + lines.length * 52} frame={c.f} />
					</Bubble>
				</g>
			) : null}
		</g>
	);
};

const MiniChat: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<g filter="url(#ma-shadow)"><rect x={x} y={y} width={300} height={190} rx={30} fill="#fff" /></g>
		<circle cx={x + 250} cy={y + 50} r={26} fill={C.archTop} />
		<Sparkle x={x + 250} y={y + 52} s={0.34} />
		<rect x={x + 60} y={y + 40} width={150} height={14} rx={7} fill={C.line} />
		<rect x={x + 30} y={y + 100} width={160} height={60} rx={26} fill="#EEF3F1" />
	</g>
);

/** recommendation card (06): three known clinics with ✓, then a gray unknown one «؟» */
const Picks: React.FC<{c: Ctx}> = ({c}) => {
	const x = 200, y = 1250, w = 680;
	const rowAt = [c.w(35), c.w(35) + 4, c.w(35) + 8, c.w(37)];
	return (
		<Pop sfx="card" frame={c.f} at={c.w(35)} x={540} y={y + 200}>
			<g filter="url(#ma-shadow)"><rect x={x} y={y} width={w} height={420} rx={34} fill="#fff" /></g>
			<T x={x + w - 40} y={y + 60} size={32} anchor="start" color={C.muted} w={800}>أفضل العيادات</T>
			{[0, 1, 2, 3].map((k) => {
				const ry = y + 120 + k * 76;
				const unknown = k === 3;
				return (
					<Pop key={k} frame={c.f} at={rowAt[k]} x={x + w / 2} y={ry}>
						<rect x={x + 30} y={ry - 30} width={w - 60} height={62} rx={20} fill={unknown ? '#fff' : C.archTop} stroke={unknown ? C.ghost : 'none'} strokeWidth={3} strokeDasharray={unknown ? '12 9' : undefined} />
						<circle cx={x + w - 70} cy={ry} r={20} fill={unknown ? C.ghost : C.primary} />
						<rect x={x + w - 330} y={ry - 8} width={230} height={16} rx={8} fill={unknown ? C.line : '#BFE6D4'} />
						{unknown ? <T x={x + 80} y={ry + 14} size={40} color={C.ghost}>؟</T> : <Tick x={x + 80} y={ry} s={0.8} frame={c.f} at={rowAt[k] + 3} />}
					</Pop>
				);
			})}
		</Pop>
	);
};

/** written pages flying into the AI arch (07) */
const Pages: React.FC<{c: Ctx}> = ({c}) => (
	<>
		{[0, 1, 2, 3].map((k) => {
			const at = c.w(44) + k * 5;
			const p = c.ramp(at, 14);
			if (p <= 0 || p >= 1) return null;
			const from = k % 2 ? [1000, 900 + k * 120] : [80, 840 + k * 130];
			const e = p * p;
			const x = from[0] + (540 - from[0]) * e, y = from[1] + (1140 - from[1]) * e;
			const s = 1 - 0.7 * e;
			return (
				<g key={k} opacity={Math.min(1, p * 4) * (1 - e * 0.8)} transform={`translate(${x} ${y}) scale(${s}) rotate(${(k % 2 ? 1 : -1) * 8})`}>
					<rect x={-80} y={-100} width={160} height={200} rx={16} fill="#fff" filter="url(#ma-shadow-s)" />
					{[0, 1, 2, 3, 4].map((l) => <rect key={l} x={-55} y={-70 + l * 30} width={l === 4 ? 60 : 110} height={12} rx={6} fill={C.line} />)}
				</g>
			);
		})}
		<Pop frame={c.f} at={c.w(46)} x={540} y={1580}>
			<g filter="url(#ma-shadow-s)"><rect x={540 - 150} y={1580 - 42} width={300} height={84} rx={42} fill="#fff" /></g>
			<g transform="translate(640 1580)" fill="none" stroke={C.primary} strokeWidth={5}>
				<circle r={24} />
				<ellipse rx={10} ry={24} />
				<path d="M -24 0 L 24 0 M -20 -12 L 20 -12 M -20 12 L 20 12" />
			</g>
			<T x={515} y={1593} size={36} color={C.primary}>الإنترنت</T>
		</Pop>
	</>
);

/** photo-app profile on the phone (08): photo tiles, story rings, the ✨ scan finds no text */
const Photos: React.FC<{c: Ctx; s: {x: number; y: number; w: number; h: number}}> = ({c, s}) => {
	const R = s.x + s.w - 40;
	const tiles = ['#CFE8DD', '#F2D7C4', '#D9E3F1', '#E9DDF0', '#F6E7BF', '#D3ECE6', '#F0D2D2', '#DCE8CF', '#E1E6EA'];
	const scan = c.ramp(c.w(56), 12);
	return (
		<g>
			<circle cx={R - 50} cy={s.y + 150} r={56} fill={C.archTop} stroke={C.accent} strokeWidth={5} />
			<Avatar look={DR} x={R - 50} y={s.y + 200} s={0.26} />
			<rect x={R - 330} y={s.y + 120} width={210} height={20} rx={10} fill={C.text} opacity={0.8} />
			<rect x={R - 300} y={s.y + 160} width={180} height={14} rx={7} fill={C.line} />
			{[0, 1, 2, 3].map((k) => (
				<Pop key={k} frame={c.f} at={c.w(52) + k * 2} x={R - 50 - k * 112} y={s.y + 300}>
					<circle cx={R - 50 - k * 112} cy={s.y + 300} r={44} fill="none" stroke={C.accent} strokeWidth={6} />
					<circle cx={R - 50 - k * 112} cy={s.y + 300} r={34} fill={tiles[k + 3]} />
				</Pop>
			))}
			{tiles.map((col, k) => {
				const tx = s.x + (2 - (k % 3)) * (s.w / 3), ty = s.y + 380 + Math.floor(k / 3) * (s.w / 3);
				const ts = s.w / 3 - 6;
				return (
					<Pop key={k} frame={c.f} at={c.w(51) + k * 2} x={tx + ts / 2} y={ty + ts / 2}>
						<rect x={tx + 3} y={ty + 3} width={ts} height={ts} fill={col} />
						<circle cx={tx + ts * 0.7} cy={ty + ts * 0.32} r={ts * 0.1} fill="#fff" opacity={0.8} />
						<path d={`M ${tx + 10} ${ty + ts} L ${tx + ts * 0.38} ${ty + ts * 0.5} L ${tx + ts * 0.62} ${ty + ts * 0.78} L ${tx + ts * 0.78} ${ty + ts * 0.62} L ${tx + ts} ${ty + ts} Z`} fill="#fff" opacity={0.6} />
					</Pop>
				);
			})}
			{scan > 0 && scan < 1 ? (
				<g opacity={Math.min(1, (1 - scan) * 4)}>
					<rect x={s.x} y={s.y + 120 + scan * (s.h - 200)} width={s.w} height={8} fill={C.accent} opacity={0.8} />
					<Sparkle x={s.x + s.w - 60} y={s.y + 100 + scan * (s.h - 200)} s={0.5} />
				</g>
			) : null}
		</g>
	);
};

/** booking page on the phone (15) */
const Booking: React.FC<{c: Ctx; s: {x: number; y: number; w: number; h: number}}> = ({c, s}) => {
	const R = s.x + s.w - 36;
	const tapped = c.f >= c.w(100);
	const tap = c.ramp(c.w(100), 10);
	const slots = ['٤:٠٠', '٤:٣٠', '٥:٠٠', '٥:٣٠', '٦:٠٠', '٦:٣٠'];
	const days = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء'];
	return (
		<g>
			<rect x={s.x} y={s.y} width={s.w} height={150} fill={C.primary} />
			<T x={R} y={s.y + 112} size={38} anchor="start" color="#fff">احجز موعدك</T>
			<T x={R} y={s.y + 210} size={28} anchor="start" color={C.muted} w={800}>اختر اليوم</T>
			{days.map((d, k) => (
				<g key={d}>
					<rect x={R - 100 - k * 108} y={s.y + 240} width={96} height={96} rx={22} fill={k === 1 ? C.primary : '#F1F5F4'} />
					<T x={R - 52 - k * 108} y={s.y + 300} size={24} color={k === 1 ? '#fff' : C.text} w={800}>{d}</T>
				</g>
			))}
			<T x={R} y={s.y + 410} size={28} anchor="start" color={C.muted} w={800}>اختر الوقت</T>
			{slots.map((t, k) => {
				const cx = R - 66 - (k % 3) * 140, cy = s.y + 480 + Math.floor(k / 3) * 100;
				const on = tapped && k === 2;
				return (
					<g key={t}>
						<rect x={cx - 62} y={cy - 38} width={124} height={76} rx={20} fill={on ? C.primary : '#fff'} stroke={on ? C.primary : C.line} strokeWidth={3} />
						<T x={cx} y={cy + 10} size={28} color={on ? '#fff' : C.text} w={800}>{t}</T>
					</g>
				);
			})}
			{tap > 0 && tap < 1 ? <circle cx={R - 66 - 2 * 140} cy={s.y + 480} r={20 + 70 * tap} fill={C.accent} opacity={0.4 * (1 - tap)} /> : null}
			<rect x={s.x + 40} y={s.y + 720} width={s.w - 80} height={90} rx={45} fill={tapped ? C.primary : C.line} />
			<T x={s.x + s.w / 2} y={s.y + 776} size={34} color="#fff">تأكيد الحجز</T>
		</g>
	);
};
const ChatIcon: React.FC = () => (
	<g>
		<rect x={-34} y={-34} width={68} height={68} rx={18} fill={C.accent} />
		<path d="M -18 -14 L 18 -14 Q 22 -14 22 -10 L 22 8 Q 22 12 18 12 L -2 12 L -12 22 L -10 12 L -18 12 Q -22 12 -22 8 L -22 -10 Q -22 -14 -18 -14 Z" fill="#fff" />
	</g>
);
const BellIcon: React.FC = () => (
	<g>
		<rect x={-34} y={-34} width={68} height={68} rx={18} fill={C.primary} />
		<path d="M -16 10 Q -14 6 -14 -2 Q -14 -18 0 -18 Q 14 -18 14 -2 Q 14 6 16 10 Z M -6 14 Q 0 22 6 14 Z" fill="#fff" />
	</g>
);

/** three AI cards that know DR (14) */
const Knowers: React.FC<{c: Ctx}> = ({c}) => (
	<>
		{[c.w(90), c.w(91), c.w(92)].map((at, k) => {
			const x = 740 - k * 330, y = 1470;
			return (
				<Pop sfx="card" key={k} frame={c.f} at={at} x={x + 140} y={y + 100}>
					<g filter="url(#ma-shadow)"><rect x={x} y={y} width={280} height={200} rx={30} fill="#fff" /></g>
					<circle cx={x + 230} cy={y + 50} r={26} fill={C.archTop} />
					<Sparkle x={x + 230} y={y + 52} s={0.34} />
					<rect x={x + 40} y={y + 42} width={150} height={14} rx={7} fill={C.line} />
					{c.f >= c.w(95) + k * 3 ? (
						<Pop frame={c.f} at={c.w(95) + k * 3} x={x + 140} y={y + 135}>
							<rect x={x + 24} y={y + 92} width={232} height={84} rx={24} fill={C.archTop} />
							<circle cx={x + 200} cy={y + 134} r={30} fill="#fff" />
							<Avatar look={DR} x={x + 200} y={y + 164} s={0.16} />
							<Tick x={x + 90} y={y + 134} s={0.8} frame={c.f} at={c.w(95) + k * 3 + 3} />
						</Pop>
					) : (
						<rect x={x + 24} y={y + 92} width={232} height={84} rx={24} fill="#EEF3F1" />
					)}
				</Pop>
			);
		})}
	</>
);

/** green scan line down a box from frame `at` over d frames */
const Scan: React.FC<{c: Ctx; at: number; d?: number; x: number; y: number; w: number; h: number}> = ({c, at, d = 14, x, y, w, h}) => {
	const p = c.ramp(at, d);
	if (p <= 0 || p >= 1) return null;
	return (
		<g opacity={Math.min(1, (1 - p) * 5)}>
			<rect x={x} y={y + p * h - 40} width={w} height={40} fill={C.accent} opacity={0.12} />
			<rect x={x} y={y + p * h} width={w} height={6} rx={3} fill={C.accent} />
		</g>
	);
};

// ---------- headlines (storyboard column «Headline lines») ----------
export const HEADS: string[] = [
	'دكتور، اليوم مريض / سأل **ChatGPT** / **سؤال واحد…** (B)', // 01
	'وعيادتك / **ما طلعت بالجواب.** (B)', // 02
	'شنو **سأل؟**', '"شنو **أحسن عيادة أسنان** / **بالسالمية؟"**', // 03
	'طلع له / **خمس عيادات…** (B)', 'وأنت / **مو منهم.** (B)', // 04
	'**ليش؟** (B)', 'مو لأنك / **مو شاطر.**', // 05
	'لأن / **الذكاء الاصطناعي**', 'ما يقدر يرشح / عيادة **ما يعرفها.**', // 06
	'وشلون **يعرف** / العيادات؟', 'من اللي مكتوب عنها / **بالإنترنت.** (B)', // 07
	'وعيادتك؟ / بس على **الإنستقرام…**', '**صور وستوريات،** (B)', 'بس ما فيها / **شي يقراه.**', // 08
	'يعني بالنسبة له… / عيادتك / **مو موجودة.** (B)', // 09
	'**والعيادات الخمس؟** (B)', 'كلهم عندهم / **شي واحد مشترك.**', // 10
	'**موقع.** (B)', 'فيه **خدماتهم،** / **أطباءهم،** **مكانهم** / **ومواعيدهم…**', // 11
	'مكتوبة بطريقة / **الذكاء الاصطناعي** / **يفهمها.**', // 12
	'وهذا بالضبط / **اللي نسويه.** (B)', // 13
	'**موقع لعيادتك** / مبني', 'عشان **ChatGPT** / **وGemini** وغيرهم', 'يقدرون يقرونه / **ويعرفونك.** (B)', // 14
	'ومو بس **جذي…**', 'المريض **يحجز** / من الموقع **على طول،**', 'ويجيه **تأكيد وتذكير** / على الواتساب.', // 15
	'**شكثر؟** (B)', '**٧٥٠ دينار،** (B)', '**دفعة وحدة،** / **بدون اشتراك.**', // 16
	'مرضاك يسألون / **نفس السؤال** / **كل يوم…**', // 17
	'خلهم يلقون / **اسمك بالجواب.** (B)', // 18
	'اكتبلي / **"موقع"** (B) / بالخاص،', 'وأوريك شلون / **تطلع عيادتك.**', // 19
];

export const CHAPTERS: Chapter[] = [
	{n: 1, label: 'ليش ما طلعت؟', word: 25, until: 64},
	{n: 2, label: 'العيادات الخمس', word: 64, until: 82},
	{n: 3, label: 'اللي نسويه', word: 82, until: 117},
];

// ---------- scenes (storyboard rows) ----------
const chair = (c: Ctx, dim: number) => {
	const s = interpolate(c.f, [c.f0, c.f0 + 10], [0.9, 1], cl);
	return <ChairOnPodium x={540} y={1450} turn={-0.95 + 0.35 * c.k} dim={dim} s={s} />;
};

export const SCENES: Scene[] = [
	{id: '01', word: 0, top: 780, back: (c) => (
		<>
			<Arch {...ONE}>{c.f >= c.w(2) ? <Pop frame={c.f} at={c.w(2)} x={540} y={1300}><Avatar look={PT} x={540} y={ONE.y + ONE.h} s={1.05} /></Pop> : null}</Arch>
			<Pop sfx="card" frame={c.f} at={c.w(4)} x={830} y={1460}><MiniChat x={680} y={1370} /></Pop>
			<Pop frame={c.f} at={c.w(5)} x={330} y={880}>
				<Bubble x={250} y={800} w={160} h={130} tail={350}><T x={330} y={898} size={80} color={C.primary}>؟</T></Bubble>
			</Pop>
		</>
	)},
	{
		id: '02', word: 7, top: 600, // K1: the hook object
		back: () => <BigArch />,
		three: (c) => chair(c, 0.5 * c.ramp(c.w(8), 12)),
		front: (c) => (
			<Pop frame={c.f} at={c.w(8)} x={540} y={1700}>
				<Pill x={540} y={1700} text="مو بالجواب" size={44} />
			</Pop>
		),
	},
	{id: '03', word: 11, top: 620, back: (c) => (
		<Pop frame={c.f} at={c.f0} x={540} y={1160}>
			<Phone {...PH}>{(s) => <Chat c={c} s={s} lines={[[13, 14, 15], [16, 17]]} replyAt={c.w(17) + 14} />}</Phone>
		</Pop>
	)},
	{
		id: '04', word: 18, top: 620, // K2: five clinics, and you are not one of them
		back: (c) => {
			const out = c.f >= c.w(23);
			return (
				<>
					<Five c={c} at={c.w(20)} />
					<Pop frame={c.f} at={c.w(22)} x={220} y={ROWS[1] + 165}>
						<Small x={COLS[2]} y={ROWS[1]} look={DR} expr={out ? 'worried' : 'smile'} dashed={out ? C.negative : undefined} />
						<T x={220} y={ROWS[1] - 22} size={34} color={C.muted}>أنت</T>
					</Pop>
					<Pop frame={c.f} at={c.w(23)} x={220} y={1460}>
						<Pill x={220} y={1460} text="مو منهم" size={40} />
					</Pop>
				</>
			);
		},
	},
	{id: '05', word: 25, top: 780, back: () => <One look={DR} />, front: (c) => <Stamp x={560} y={1455} text="شاطر ✓" color={C.primary} frame={c.f} at={c.w(29)} size={52} rot={-7} />},
	{id: '06', word: 30, top: 780, back: (c) => (
		<>
			<Arch {...ONE}><Pop sfx="shimmer" frame={c.f} at={c.w(31)} x={540} y={1060}><Sparkle x={540} y={1060} s={2.6} /></Pop></Arch>
			<Picks c={c} />
		</>
	)},
	{id: '07', word: 39, top: 780, back: (c) => (
		<>
			<Arch {...ONE}><Sparkle x={540} y={1140} s={2.6 * (1 + 0.08 * c.ramp(c.w(44) + 10, 8) * (1 - c.ramp(c.w(44) + 18, 8)))} /></Arch>
			<Pages c={c} />
		</>
	)},
	{id: '08', word: 47, top: 620, back: (c) => (
		<>
			<Pop frame={c.f} at={c.f0} x={540} y={1160}>
				<Phone {...PH}>{(s) => <Photos c={c} s={s} />}</Phone>
			</Pop>
			<Pop frame={c.f} at={c.w(57)} x={540} y={1770}>
				<g filter="url(#ma-shadow-s)"><rect x={540 - 130} y={1770 - 42} width={260} height={84} rx={42} fill="#fff" /></g>
				<T x={540} y={1783} size={36} color={C.muted}>نص مكتوب</T>
			</Pop>
			<Cross x={540} y={1770} r={52} frame={c.f} at={c.w(57) + 4} />
		</>
	)},
	{
		id: '09', word: 58, top: 780, // K3: to the AI, your clinic does not exist
		back: (c) => {
			const g = c.ramp(c.w(63), 8);
			return (
				<>
					<One look={DR} expr={c.f >= c.w(61) ? 'worried' : 'smile'} ghost={g} />
					<Pop frame={c.f} at={c.w(59)} x={800} y={840}>
						<circle cx={800} cy={840} r={70} fill="#fff" filter="url(#ma-shadow-s)" />
						<Sparkle x={800} y={842} s={0.95} />
					</Pop>
				</>
			);
		},
		front: (c) => <Stamp x={560} y={1455} text="مو موجودة" frame={c.f} at={c.w(63) + 2} size={52} />,
	},
	{id: '10', word: 64, top: 620, back: (c) => {
		const link = c.ramp(c.w(70), 12);
		const pts = FIVE.map((d) => `${d.x + 140},${d.y}`).join(' ');
		return (
			<>
				{link > 0 ? <polyline points={pts} fill="none" stroke={C.accent} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - link} /> : null}
				<Five c={c} at={c.f0} />
				<Pop frame={c.f} at={c.w(70) + 8} x={220} y={1225}>
					<circle cx={220} cy={1225} r={90} fill="#fff" filter="url(#ma-shadow)" />
					<T x={220} y={1262} size={110} color={C.primary}>؟</T>
				</Pop>
			</>
		);
	}},
	{id: '11', word: 71, top: 600, back: (c) => ( // K4: what the five have
		<g transform={`translate(0 ${60 * (1 - c.ramp(c.w(71), 10))})`} opacity={c.ramp(c.w(71), 6)}>
			<Site c={c} rows={[c.w(73), c.w(74), c.w(75), c.w(76)]} />
		</g>
	)},
	{id: '12', word: 77, top: 600, back: (c) => (
		<>
			<Site c={c} rows={[0, 0, 0, 0]} />
			<Pop sfx="shimmer" frame={c.f} at={c.w(79)} x={150} y={640}>
				<circle cx={150} cy={640} r={62} fill="#fff" filter="url(#ma-shadow-s)" />
				<Sparkle x={150} y={642} s={0.8} />
			</Pop>
			<Scan c={c} at={c.w(81)} x={150} y={706} w={780} h={900} />
		</>
	)},
	{id: '13', word: 82, top: 780, back: (c) => (
		<>
			{c.f >= c.w(85) ? <path d={`M ${ONE.x} ${ONE.y + ONE.w / 2} A ${ONE.w / 2} ${ONE.w / 2} 0 0 1 ${ONE.x + ONE.w} ${ONE.y + ONE.w / 2} L ${ONE.x + ONE.w} ${ONE.y + ONE.h} L ${ONE.x} ${ONE.y + ONE.h} Z`} fill="none" stroke={C.accent} strokeWidth={30} opacity={0.35 * c.ramp(c.w(85), 8)} filter="url(#ma-glow)" /> : null}
			<One look={DR} expr={c.f >= c.w(85) ? 'proud' : 'smile'} />
			{[[300, 820, 0], [790, 900, 3], [250, 1250, 6]].map(([x, y, d]) => <Pop sfx="shimmer" key={x} frame={c.f} at={c.w(85) + d} x={x} y={y}><Sparkle x={x} y={y} s={0.7} /></Pop>)}
		</>
	)},
	{id: '14', word: 86, top: 600, back: (c) => (
		<>
			<g transform="translate(540 620) scale(0.8) translate(-540 -620)">
				<Pop sfx="card" frame={c.f} at={c.w(86)} x={540} y={1100}>
					<Site c={c} rows={[c.w(87), c.w(87) + 4, c.w(88), c.w(88) + 4]} owner />
				</Pop>
				<Scan c={c} at={c.w(94)} x={150} y={706} w={780} h={900} />
			</g>
			<Knowers c={c} />
		</>
	)},
	{id: '15', word: 96, top: 620, back: (c) => (
		<Pop frame={c.f} at={c.f0} x={540} y={1160}>
			<Phone {...PH}>{(s) => (
				<>
					<Booking c={c} s={s} />
					<Notice x={s.x + 16} y={s.y + 60} w={s.w - 32} frame={c.f} at={c.w(106)} title="تأكيد الموعد" body="تم تأكيد موعدك ✓" icon={<ChatIcon />} />
					<Notice x={s.x + 16} y={s.y + 205} w={s.w - 32} frame={c.f} at={c.w(107)} title="تذكير" body="موعدك بكرة الساعة ٥" icon={<BellIcon />} />
				</>
			)}</Phone>
		</Pop>
	)},
	{id: '16', word: 110, top: 600, back: (c) => <Price c={c} />}, // K5: the price
	{id: '17', word: 117, top: 620, back: (c) => {
		const faces: [Look, number, number][] = [[PT, 150, 900], [DENTISTS[1], 930, 980], [{hair: 'curly', top: {kind: 'tee', color: C.rust}}, 160, 1300]];
		const days = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
		return (
			<>
				<Pop frame={c.f} at={c.f0} x={540} y={1160}>
					<Phone {...PH}>{(s) => <Chat c={c} s={s} lines={[[13, 14, 15], [16, 17]]} full replyAt={c.w(120)} />}</Phone>
				</Pop>
				{faces.map(([look, x, y], k) => (
					<Pop key={k} frame={c.f} at={c.w(117) + k * 3} x={x} y={y}>
						<circle cx={x} cy={y} r={78} fill={C.archTop} stroke={C.accent} strokeWidth={6} filter="url(#ma-shadow-s)" />
						<Avatar look={look} x={x} y={y + 66} s={0.34} />
						<Bubble x={x - 30} y={y - 150} w={60} h={56} r={20} tail={x}><T x={x} y={y - 108} size={34} color={C.primary}>؟</T></Bubble>
					</Pop>
				))}
				{days.map((d, k) => {
					const x = 870 - k * 110, at = c.w(121) + k * 3;
					return (
						<Pop key={d} frame={c.f} at={at} x={x} y={1760}>
							<rect x={x - 46} y={1714} width={92} height={92} rx={22} fill={C.archTop} stroke={C.accent} strokeWidth={4} />
							<T x={x} y={1748} size={24} color={C.muted}>{d}</T>
							<Tick x={x} y={1782} s={0.55} frame={c.f} at={at + 3} />
						</Pop>
					);
				})}
			</>
		);
	}},
	{id: '18', word: 123, top: 600, back: () => <BigArch />, three: (c) => chair(c, 0), front: (c) => (
		<>
			<Pop frame={c.f} at={c.w(125)} x={720} y={900}>
				<g filter="url(#ma-shadow-s)"><rect x={600} y={862} width={240} height={76} rx={38} fill={C.primary} /></g>
				<T x={720} y={913} size={38} color="#fff">عيادتك</T>
			</Pop>
			<Pop frame={c.f} at={c.w(126)} x={540} y={1700}>
				<Pill x={540} y={1700} text="بالجواب ✓" color={C.primary} size={44} />
			</Pop>
		</>
	)},
	{id: '19', word: 127, top: 780, glow: 0, back: (c) => <EndCard c={c} />}, // H5: the end card
];

/** story sounds the picture can't tell (style §11): [role, word, seconds after the word, gain] */
const STORY: [string, number, number, number?][] = [
	['swoosh', 11, -0.12, 0.8], // 03 the phone comes in
	['key', 13, 0.03], ['key', 14, 0.03], ['key', 15, 0.03], ['key', 16, 0.03], ['key', 17, 0.03], // the question types
	['swoosh', 44, 0.15], // 07 written pages fly into the AI
	['swoosh', 47, -0.12, 0.8], // 08 the phone comes in
	['scan', 56, 0], // 08 the AI scans the photos
	['swoosh', 70, 0.05, 0.7], // 10 the line links the five
	['scan', 81, 0], // 12 the AI reads the site
	['scan', 94, 0], // 14 the AIs read his site
	['swoosh', 96, -0.12, 0.8], // 15 the phone comes in
	['tap', 100, 0], // 15 the patient taps a time
];
export const CUES = STORY.map(([role, word, dt, gain]) => ({role, word, dt, gain}));
