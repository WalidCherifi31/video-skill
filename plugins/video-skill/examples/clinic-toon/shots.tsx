// «راتب شهر واحد»: the pictures (storyboard v1, approved 2026-12-13). Words by index in timing/captions.json:
// c.at(7) = when word 7 («راتب») is heard. Scenes are in world space (the 1080 × 1920 room, under the camera);
// `fx` draws the floating symbols in screen space (c.S maps a world point to the screen).
// All 19 shots built (keyframes 01, 04, 09, 12, 15, 19 approved; the rest for motion draft v01).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {PriceTag, ResultCard, SearchBar, WebCard} from '../../styles/cozy-toon/components/cards';
import {type FaceState, Head, HeroSit, OUTFITS, Person, Phone} from '../../styles/cozy-toon/components/Hero';
import {ClinicRoom, RoomSide} from '../../styles/cozy-toon/components/Room';
import {Poof, Sparkle, Symbol} from '../../styles/cozy-toon/components/symbols';
import {type Cam, type Ctx, type Shot, WIDE} from '../../styles/cozy-toon/components/ToonFilm';
import {C} from '../../styles/cozy-toon/components/palette';
import captions from './timing/captions.json';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const breath = (t: number) => Math.sin((t / 3) * Math.PI * 2);
/** blink every ≈ 2.7 s for 3 frames */
const blink = (f: FaceState, t: number, seed = 0): FaceState =>
	((t + seed) % 2.7) * 30 < 3 && ['open', 'wide', 'half'].includes(f.eyes) ? {...f, eyes: 'shut'} : f;
/** the face that applies at time t: the last entry whose word has been heard */
const faceAt = (c: Ctx, seq: [number, FaceState][]): FaceState => {
	let cur = seq[0][1];
	for (const [w, fs] of seq) if (c.t >= (w < 0 ? -1 : c.at(w))) cur = fs;
	return cur;
};
const squashAt = (c: Ctx, words: number[]) => (words.some((w) => c.f >= Math.round(c.at(w) * 30) && c.f < Math.round(c.at(w) * 30) + 2) ? 0.035 : 0);
/** the bubble's tail points at a screen point */
const tailTo = (x: number, y: number, tx: number, ty: number) => (Math.atan2(ty - y, tx - x) * 180) / Math.PI;

// cast and places -----------------------------------------------------------------------------------------
const DR = {x: 330, y: 1790, s: 0.9}; // the hero, front left in the clinic
const DR_HEAD: [number, number] = [DR.x, DR.y - 1136 * DR.s];
const DR2 = {x: 730, y: 1560, s: 0.6}; // the employee doctor at the chair
const DR_CLOSE: Cam = {x: 330, y: 880, z: 1.8};
const PHONE_CLOSE: Cam = {x: 520, y: 1000, z: 1.6};
const PT_HEAD: [number, number] = [640, 905];

const calm: FaceState = {eyes: 'open', brows: 'none', mouth: 'smile'};
/** 02 → 03 run on: the face and the held envelope where 02 ends */
const END02: FaceState = {eyes: 'wide', brows: 'worried', mouth: 'flat'};
const HOLD02: [[number, number], [number, number]] = [[-160, -560], [60, -840]];
const ELB02: [null, [number, number]] = [null, [190, -760]];
const ENV = <g transform="scale(1.4)"><Symbol x={0} y={-20} icon="envelope" k={1} bubble={false} /></g>;

const Clinic: React.FC<{c: Ctx; dr: Partial<React.ComponentProps<typeof Person>> & {face: FaceState}; dr2?: Partial<React.ComponentProps<typeof Person>> | false; min?: number; spin?: number; calFlip?: number}> = ({c, dr, dr2, min = 540, spin, calFlip}) => (
	<>
		<ClinicRoom min={min} spin={spin} calFlip={calFlip} />
		{dr2 !== false && dr2 && (
			<Person id="dr2" {...DR2} outfit={OUTFITS.scrubs} face={blink(calm, c.t, 1.3)} breath={breath(c.t + 1)} {...dr2} />
		)}
		<Person id="dr" {...DR} outfit={OUTFITS.doctor} breath={breath(c.t)} {...dr} face={blink(dr.face, c.t)} />
	</>
);

const Home: React.FC<{c: Ctx; face: FaceState; look?: [number, number]; min?: number; spin?: number; dx?: number; dy?: number; lean?: number; tap?: number; squash?: number}> = ({
	c, face, look = [-0.85, 0.7], min = 730, spin, dx = 0, dy = 0, lean = 0, tap = 0, squash = 0,
}) => (
	<>
		<RoomSide min={min} spin={spin} />
		<g transform={`translate(${dx} ${dy}) rotate(${lean} 700 1450)`}>
			<HeroSit breath={breath(c.t)} face={blink(face, c.t, 0.7)} look={look} glow={1} shake={tap * 12} squash={squash} />
		</g>
	</>
);
/** a thumb tap on the phone at second a (4 frames) */
const tapAt = (c: Ctx, a: number) => (c.f >= Math.round(a * 30) && c.f < Math.round(a * 30) + 4 ? 1 : 0);
/** pop and later poof: the symbol shows from `a` until `b`, then a dust cloud */
const poofK = (c: Ctx, b: number) => interpolate(c.f, [Math.round(b * 30), Math.round(b * 30) + 10], [0, 1], cl);
/** a bubble with the doctor's own face in it */
const FaceBubble: React.FC<{x: number; y: number; k: number; s?: number; cross?: number; tail?: number}> = ({x, y, k, s = 1, cross = 0, tail = 120}) => {
	if (k <= 0) return null;
	const pop = k < 0.6 ? (k / 0.6) * 1.12 : 1.12 - ((k - 0.6) / 0.4) * 0.12;
	return (
		<g transform={`translate(${x} ${y}) scale(${s * pop})`}>
			<g transform={`rotate(${tail})`}><path d="M30 -14 L62 0 L30 14 Z" fill="#fff" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" /></g>
			<circle r={44} fill="#fff" stroke={C.ink} strokeWidth={4} />
			<g transform={`rotate(${tail})`}><path d="M28 -11 L40 0 L28 11 Z" fill="#fff" /></g>
			<path d="M-22 40 Q0 18 22 40" fill="#F6F4EF" stroke={C.ink} strokeWidth={3} />
			<Head id="fb" x={0} y={-4} r={26} face={calm} />
			{cross > 0 && <path d={`M-30 -30 L${-30 + 60 * Math.min(1, cross)} ${-30 + 60 * Math.min(1, cross)}`} stroke={C.red} strokeWidth={9} strokeLinecap="round" />}
		</g>
	);
};
/** speed lines trailing a body that runs left */
const Speed: React.FC<{x: number; y: number; o: number}> = ({x, y, o}) =>
	o <= 0 ? null : (
		<g opacity={o} stroke={C.ink} strokeWidth={8} strokeLinecap="round">
			{[[-260, 320], [-120, 420], [0, 360], [140, 300], [260, 380]].map(([dy, len], i) => <path key={i} d={`M${x + 80 + i * 30} ${y + dy} h${len}`} />)}
		</g>
	);

// the shots ---------------------------------------------------------------------------------------------------
export const SHOTS: Shot[] = [
	{
		// 01 K1: a clinic owner pays the doctor who works for him every month
		id: '01', word: 0, cam: [{x: 540, y: 980, z: 1.04}, WIDE],
		scene: (c) => {
			const walk = c.ramp(c.at(2), 0.9, Easing.out(Easing.cubic));
			const give = c.ramp(c.at(7), 0.4);
			return (
				<Clinic
					c={c}
					dr={{face: faceAt(c, [[-1, calm], [10, {eyes: 'happy', brows: 'flat', mouth: 'grin'}]]), pose: give > 0.5 ? 'give' : 'down', look: give > 0.5 ? [0.9, 0.3] : [0, 0], hold: give > 0.5 ? <g transform="scale(1.4)"><Symbol x={0} y={-20} icon="envelope" k={1} bubble={false} /></g> : undefined, squash: squashAt(c, [10])}}
					dr2={{x: 1180 - (1180 - DR2.x) * walk, face: blink(calm, c.t, 1.3), look: [-0.8, 0.2], pose: 'down'}}
				/>
			);
		},
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			const flip = interpolate(c.t, [c.at(8), c.at(9) + 0.3], [0, 1], cl);
			return (
				<>
					<Symbol x={hx - 120} y={hy - 330} icon="envelope" k={c.pop(c.at(7))} s={1.7} tail={tailTo(hx - 120, hy - 330, hx, hy)} />
					<Symbol x={hx + 230} y={hy - 300} icon="calendar" text={flip < 0.5 ? '١' : '٣٠'} k={c.pop(c.at(8))} s={1.7} tail={tailTo(hx + 230, hy - 300, hx, hy)} />
				</>
			);
		},
	},
	{
		// 02: one month's pay could change the whole clinic
		id: '02', word: 11, cam: [DR_CLOSE, {...DR_CLOSE, z: 1.95}],
		scene: (c) => <Clinic c={c} dr={{face: faceAt(c, [[-1, calm], [17, END02]]), pose: HOLD02, elbows: ELB02, look: c.t < c.at(17) ? [0.35, 0.7] : [0, 0], hold: ENV, squash: squashAt(c, [17])}} dr2={{face: calm}} />,
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			const [ex, ey] = c.S(DR.x + 60 * DR.s, DR.y - 860 * DR.s);
			const glow = c.ramp(c.at(12), 0.3);
			return (
				<>
					{glow > 0 && <circle cx={ex} cy={ey} r={90 + 20 * Math.sin(c.t * 6)} fill="none" stroke={C.gold} strokeWidth={8} opacity={0.8 * glow} />}
					{glow > 0 && [[-110, -80], [100, -100], [120, 60]].map(([dx, dy], i) => <Sparkle key={i} x={ex + dx} y={ey + dy} s={0.8} k={(((c.t - c.at(12)) * 30 + i * 7) / 24) % 1} />)}
					<Symbol x={hx + 250} y={hy - 300} icon="clinic" k={c.pop(c.at(18))} s={1.7} tail={tailTo(hx + 250, hy - 300, hx, hy)} />
					{c.t >= c.at(19) && [[hx + 150, hy - 400], [hx + 360, hy - 380], [hx + 340, hy - 190]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={0.9} k={(((c.t - c.at(19)) * 30 + i * 6) / 22) % 1} />)}
				</>
			);
		},
	},
	{
		// 03: let me tell you how (same camera, keeps pushing in; the hand goes to the chin)
		id: '03', word: 21, cam: [{...DR_CLOSE, z: 1.95}, {...DR_CLOSE, z: 2.1}],
		scene: (c) => {
			const k = c.ramp(c.t0, 0.45);
			const pose: [[number, number], [number, number]] = [[-160, -560], [60 + (70 - 60) * k, -840 + (-925 + 840) * k]];
			return <Clinic c={c} dr={{face: faceAt(c, [[-1, END02], [22, {eyes: 'open', brows: 'worried', mouth: 'smile'}]]), pose, elbows: ELB02, look: [0, 0], hold: k < 1 ? <g transform={`scale(${1 - k})`}>{ENV}</g> : undefined}} dr2={{face: calm}} />;
		},
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			return <Symbol x={hx + 270} y={hy - 260} icon="question" k={c.pop(c.at(23))} s={1.8} tail={tailTo(hx + 270, hy - 260, hx, hy)} />;
		},
	},
	{
		// 04 K2: a young man who wants braces searches on his phone
		id: '04', word: 24, in: 'dissolve', cam: [WIDE, {x: 560, y: 960, z: 1.04}],
		scene: (c) => <Home c={c} face={faceAt(c, [[-1, {eyes: 'open', brows: 'none', mouth: 'flat'}], [29, calm]])} />,
		fx: (c) => {
			const typed = interpolate(c.t, [c.at(34), c.at(35) + 0.5], [0, 1], cl);
			return (
				<>
					<Symbol x={250} y={640} icon="braces" k={c.pop(c.at(29))} s={1.5} tail={tailTo(250, 640, ...PT_HEAD)} />
					<SearchBar x={600} y={480} k={c.pop(c.at(34))} text="تقويم أسنان" typed={typed} />
				</>
			);
		},
	},
	{
		// 05: he can't find this doctor
		id: '05', word: 36, cam: [PHONE_CLOSE, {...PHONE_CLOSE, z: 1.7}],
		scene: (c) => <Home c={c} face={faceAt(c, [[-1, calm], [39, {eyes: 'half', brows: 'worried', mouth: 'flat'}]])} tap={tapAt(c, c.at(37))} squash={squashAt(c, [39])} />,
		fx: (c) => (
			<>
				<FaceBubble x={230} y={380} k={c.pop(c.at(38))} s={1.8} cross={c.ramp(c.at(39), 0.2)} tail={tailTo(230, 380, 700, 800)} />
				<ResultCard x={600} y={250} k={c.pop(c.at(40))} title="" empty s={0.95} />
			</>
		),
	},
	{
		// 06: he is only on a photo app; the searches pass him by
		id: '06', word: 41, in: 'dissolve', cam: [{x: 540, y: 960, z: 1.04}, WIDE],
		scene: (c) => (
			<Clinic
				c={c}
				dr={{face: faceAt(c, [[-1, {eyes: 'open', brows: 'none', mouth: 'grin'}], [47, {eyes: 'open', brows: 'flat', mouth: 'flat'}]]), pose: 'phone', look: c.t < c.at(47) ? [0.2, 0.8] : [0.9, -0.5], hold: <Phone x={-36} y={-70} a={-4} s={0.95} glow={1} />}}
				dr2={{face: calm}}
			/>
		),
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			const flights = [0, 1, 2, 3].map((i) => ({h: c.ramp(c.at(48) + i * 0.35, 0.9, Easing.linear), y: hy - 380 + i * 110}));
			return (
				<>
					<Symbol x={hx + 220} y={hy + 120} icon="photo" k={c.pop(c.at(46))} s={1.7} tail={tailTo(hx + 220, hy + 120, hx + 40, hy + 260)} />
					{flights.map((fl, i) => (fl.h > 0 && fl.h < 1 ? <SearchBar key={i} x={2300 - 3700 * fl.h} y={fl.y + Math.sin(fl.h * 6) * 20} k={1} text="دكتور أسنان" s={0.5} /> : null))}
				</>
			);
		},
	},
	{
		// 07: the patient goes to the first clinic he finds (taps, then runs off left)
		id: '07', word: 50, in: 'dissolve',
		scene: (c) => {
			const hop = c.ramp(c.at(55) - 0.15, 0.15);
			const run = c.ramp(c.at(55), 0.45, Easing.in(Easing.quad));
			return (
				<>
					<Home c={c} face={faceAt(c, [[-1, calm], [53, {eyes: 'happy', brows: 'none', mouth: 'grin'}]])} look={[-0.85, 0.7]} tap={tapAt(c, c.at(50))} dx={-2600 * run} dy={-60 * hop} lean={-6 * hop} />
					<Speed x={600 - 2600 * run} y={1250} o={run > 0 && run < 1 ? 1 - run * 0.5 : 0} />
					<Poof x={640} y={1330} k={interpolate(c.t, [c.at(55) + 0.1, c.at(55) + 0.6], [0, 1], cl)} s={2.2} />
				</>
			);
		},
		fx: (c) => <ResultCard x={560} y={430} k={c.pop(c.at(53))} title="عيادة أسنان" rank="١" stars={3} mark={c.t >= c.at(55) ? 'ok' : undefined} s={1.1} />,
	},
	{
		// 08: the other clinic is no better than his
		id: '08', word: 57, in: 'dissolve', cam: [DR_CLOSE, {...DR_CLOSE, z: 1.86}],
		scene: (c) => <Clinic c={c} dr={{face: faceAt(c, [[-1, {eyes: 'wide', brows: 'worried', mouth: 'shock', sweat: 0.5}], [59, {eyes: 'squint', brows: 'angry', mouth: 'frown'}]]), pose: c.t < c.at(59) ? 'shrug' : 'down', squash: squashAt(c, [57, 59])}} dr2={{face: calm}} />,
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			return (
				<>
					<ResultCard x={300} y={250} k={c.pop(c.at(58))} title="عيادتك" stars={3} s={0.85} a={-3} />
					<ResultCard x={790} y={250} k={c.pop(c.at(58) + 0.2)} title="عيادة أسنان" stars={3} s={0.85} a={3} />
					<Symbol x={hx + 320} y={hy - 60} icon="text" text="!" tint={C.red} k={c.pop(c.at(59))} s={1.7} tail={tailTo(hx + 320, hy - 60, hx, hy)} />
				</>
			);
		},
	},
	{
		// 09 K3: it has a website, so searches find it
		id: '09', word: 62, cam: [{x: 540, y: 960, z: 1.06}, WIDE],
		scene: (c) => <Clinic c={c} dr={{face: faceAt(c, [[-1, {eyes: 'open', brows: 'flat', mouth: 'flat'}], [64, {eyes: 'squint', brows: 'worried', mouth: 'frown'}]]), look: [0.9, -0.4], pose: 'down', squash: squashAt(c, [64])}} />,
		fx: (c) => {
			const card: [number, number] = [740, 600];
			const hits = [0, 1, 2].map((i) => c.ramp(c.at(70) + i * 0.3, 0.45, Easing.in(Easing.quad)));
			const checks = hits.filter((h) => h >= 1).length;
			return (
				<>
					<WebCard x={card[0]} y={card[1]} k={c.pop(c.at(64))} title="عيادة أسنان" s={0.8} fp={interpolate(c.f, [Math.round(c.at(65) * 30), Math.round(c.at(65) * 30) + 6], [0, 1], cl)} checks={checks} a={3} />
					{hits.map((h, i) =>
						h > 0 && h < 1 ? <SearchBar key={i} x={-1300 + (card[0] + 1300) * h} y={300 + i * 160 + (card[1] - 300 - i * 160) * h} k={1} text="دكتور أسنان" s={0.4 * (1 - 0.5 * h)} /> : null,
					)}
				</>
			);
		},
	},
	{
		// 10: he books with one tap, no waiting for a reply
		id: '10', word: 73, in: 'dissolve', cam: [PHONE_CLOSE, {...PHONE_CLOSE, z: 1.68}],
		scene: (c) => <Home c={c} face={faceAt(c, [[-1, calm], [77, {eyes: 'open', brows: 'none', mouth: 'grin'}], [83, {eyes: 'happy', brows: 'none', mouth: 'grin'}]])} tap={tapAt(c, c.at(75))} squash={squashAt(c, [77])} />,
		fx: (c) => {
			const press = interpolate(c.f, [Math.round(c.at(75) * 30), Math.round(c.at(75) * 30) + 3, Math.round(c.at(75) * 30) + 9], [0, 1, 0], cl);
			return (
				<>
					<WebCard x={250} y={330} k={c.pop(c.at(73))} title="عيادة أسنان" s={0.72} press={press} checks={c.t >= c.at(77) ? 1 : 0} a={-3} />
					{c.t < c.at(83) + 0.05 && <Symbol x={880} y={300} icon="dm" k={c.pop(c.at(80))} s={1.7} cross={c.ramp(c.at(82), 0.2)} tail={tailTo(880, 300, 760, 700)} />}
					<Poof x={880} y={300} k={poofK(c, c.at(83))} s={1.3} />
				</>
			);
		},
	},
	{
		// 11: he picks a time, gets a confirmation and a reminder (the clock jumps to the next day)
		id: '11', word: 84,
		scene: (c) => (
			<Home
				c={c}
				face={faceAt(c, [[-1, calm], [96, {eyes: 'happy', brows: 'none', mouth: 'grin', blush: true}]])}
				lean={-4 * c.ramp(c.at(84), 0.6)}
				tap={tapAt(c, c.at(85))}
				min={730 + interpolate(c.t, [c.at(94), c.at(94) + 0.5], [0, 1250], {...cl, easing: Easing.inOut(Easing.cubic)})}
				spin={c.t >= c.at(94) && c.t < c.at(94) + 0.6 ? 1 : 0}
				squash={squashAt(c, [96])}
			/>
		),
		fx: (c) => {
			const [hx, hy] = PT_HEAD;
			return (
				<>
					<Symbol x={250} y={600} icon="calendar" text="١٥" k={c.pop(c.at(85))} s={1.7} tail={tailTo(250, 600, hx, hy)} />
					<Symbol x={320} y={530} icon="check" k={c.pop(c.at(86))} s={0.8} bubble={false} />
					<Symbol x={420} y={380} icon="okchat" k={c.pop(c.at(88))} s={1.7} tail={tailTo(420, 380, hx, hy)} />
					<Symbol x={880} y={480} icon="bell" k={c.pop(c.at(96))} s={1.7} tail={tailTo(880, 480, hx, hy)} />
				</>
			);
		},
	},
	{
		// 12 K4: no lost calls, no forgotten dates, no chasing messages
		id: '12', word: 97, in: 'dissolve', cam: [WIDE, {x: 500, y: 940, z: 1.05}],
		scene: (c) => (
			<Clinic
				c={c}
				dr={{face: faceAt(c, [[-1, {eyes: 'half', brows: 'worried', mouth: 'flat', sweat: 0.6}], [110, {eyes: 'happy', brows: 'flat', mouth: 'smile'}]]), pose: c.t >= c.at(110) ? 'hips' : 'down', squash: squashAt(c, [110])}}
				min={600 + interpolate(c.t, [c.at(107), c.at(108) + 0.4], [0, 480], {...cl, easing: Easing.inOut(Easing.cubic)})}
				spin={c.t >= c.at(107) && c.t < c.at(108) + 0.5 ? 1 : 0}
			/>
		),
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			const gone = Math.round(c.at(110) * 30);
			const ring = Array.from({length: 7}, (_, i) => {
				const a = ((i / 7) * 360 + (c.t - c.at(106)) * 120) * (Math.PI / 180);
				return {x: hx + 60 + Math.cos(a) * 330, y: hy - 240 + Math.sin(a) * 100, t0: c.at(106) + i * 0.17, depth: 0.85 + 0.15 * Math.sin(a)};
			});
			const poof = (t: number) => interpolate(c.f, [Math.round(t * 30), Math.round(t * 30) + 10], [0, 1], cl);
			return (
				<>
					{c.t < c.at(100) + 0.05 && <Symbol x={hx - 170} y={hy - 330} icon="missed" k={c.pop(c.at(99))} s={1.7} tail={tailTo(hx - 170, hy - 330, hx, hy)} />}
					<Poof x={hx - 170} y={hy - 330} k={poof(c.at(100))} s={1.2} />
					{c.t < c.at(103) + 0.05 && <Symbol x={hx + 230} y={hy - 340} icon="calendar" text="؟" k={c.pop(c.at(102))} s={1.7} cross={c.ramp(c.at(103) - 0.25, 0.2)} tail={tailTo(hx + 230, hy - 340, hx, hy)} />}
					<Poof x={hx + 230} y={hy - 340} k={poof(c.at(103))} s={1.2} />
					{ring.map((r, i) => (c.f < gone ? <Symbol key={i} x={r.x} y={r.y} icon="dm" k={c.pop(r.t0)} s={1.45 * r.depth} count={i % 3 === 0 ? i + 2 : undefined} tail={tailTo(r.x, r.y, hx, hy)} /> : <Poof key={i} x={r.x} y={r.y} k={poof(c.at(110))} />))}
					{c.t >= c.at(110) && [[hx - 260, hy - 120], [hx + 280, hy - 80], [hx - 200, hy + 220], [hx + 250, hy + 260]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={0.9} k={((c.t - c.at(110)) * 30 + i * 6) / 24 % 1} />)}
				</>
			);
		},
	},
	{
		// 13: how much does it cost?
		id: '13', word: 111, cam: [DR_CLOSE, {...DR_CLOSE, z: 1.9}],
		scene: (c) => <Clinic c={c} min={1080} dr={{face: faceAt(c, [[-1, {eyes: 'open', brows: 'flat', mouth: 'smile'}], [112, {eyes: 'squint', brows: 'worried', mouth: 'puff'}]]), pose: 'chin', look: [0.5, -0.5]}} dr2={{face: calm}} />,
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			return (
				<>
					<Symbol x={hx + 260} y={hy - 300} icon="coin" k={c.pop(c.at(112))} s={1.8} tail={tailTo(hx + 260, hy - 300, hx, hy)} />
					<Symbol x={hx + 410} y={hy - 440} icon="question" k={c.pop(c.at(113))} s={1.6} bubble={false} />
				</>
			);
		},
	},
	{
		// 14: the same as one month of that doctor's pay
		id: '14', word: 115, cam: [WIDE, {x: 560, y: 960, z: 1.04}],
		scene: (c) => <Clinic c={c} min={1080} dr={{face: faceAt(c, [[-1, {eyes: 'wide', brows: 'worried', mouth: 'shock'}], [119, {eyes: 'wide', brows: 'flat', mouth: 'smile'}]]), pose: [[-160, -560], [330, -760]], look: [0.9, 0.2], squash: squashAt(c, [115])}} dr2={{face: faceAt(c, [[-1, calm], [119, {eyes: 'happy', brows: 'none', mouth: 'smile'}]]), look: [-0.8, 0]}} />,
		fx: (c) => {
			const [x, y] = c.S(DR2.x, DR2.y - 1136 * DR2.s);
			return (
				<>
					<Symbol x={x + 20} y={y - 250} icon="envelope" k={c.pop(c.at(116))} s={1.8} tail={tailTo(x + 20, y - 250, x, y)} />
					<Symbol x={x + 190} y={y - 330} icon="calendar" text="١" k={c.pop(c.at(117))} s={1.2} tail={tailTo(x + 190, y - 330, x, y)} />
				</>
			);
		},
	},
	{
		// 15 K5: 750 KD once, no subscription, until the end of the year
		id: '15', word: 121, cam: [DR_CLOSE, {...DR_CLOSE, z: 1.88}],
		scene: (c) => (
			<Clinic
				c={c}
				dr={{face: faceAt(c, [[-1, {eyes: 'wide', brows: 'worried', mouth: 'smile'}], [123, {eyes: 'open', brows: 'flat', mouth: 'grin'}], [126, {eyes: 'happy', brows: 'flat', mouth: 'grin', blush: true}]]), pose: c.t >= c.at(125) ? 'thumb' : 'down', thumb: c.t >= c.at(125), squash: squashAt(c, [121, 126])}}
			/>
		),
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			return (
				<>
					<PriceTag x={540} y={hy - 470} k={c.pop(c.at(121))} text="٧٥٠ د.ك" s={1.1} />
					<Symbol x={150} y={hy - 140} icon="text" text="١×" k={c.pop(c.at(123))} s={1.5} tail={tailTo(150, hy - 140, hx, hy)} />
					<Symbol x={935} y={hy - 150} icon="repeat" k={c.pop(c.at(125))} s={1.5} cross={c.ramp(c.at(126), 0.2)} tail={tailTo(935, hy - 150, hx, hy)} />
					<Symbol x={150} y={hy + 180} icon="calendar" text="٣١ ديسمبر" k={c.pop(c.at(128))} s={1.8} tail={tailTo(150, hy + 180, hx, hy)} />
				</>
			);
		},
	},
	{
		// 16: the salary goes out every month; the website works every day
		id: '16', word: 131,
		scene: (c) => (
			<Clinic
				c={c}
				dr={{face: faceAt(c, [[-1, calm], [137, {eyes: 'open', brows: 'flat', mouth: 'grin'}], [141, {eyes: 'happy', brows: 'flat', mouth: 'grin', blush: true}]]), pose: c.t < c.at(137) ? 'give' : 'hips', look: c.t < c.at(137) ? [0.9, 0.2] : [0.6, -0.4], squash: squashAt(c, [137])}}
				dr2={{face: faceAt(c, [[-1, calm], [134, {eyes: 'happy', brows: 'none', mouth: 'grin'}]])}}
				min={1080 + interpolate(c.t, [c.at(138), c.t1], [0, 900], cl)}
				spin={c.t >= c.at(138) ? 1 : 0}
				calFlip={c.t >= c.at(133) && c.t < c.at(137) ? ((c.t - c.at(133)) * 3) % 1 : 0}
			/>
		),
		fx: (c) => {
			const envs = [0, 1, 2, 3, 4].map((i) => c.ramp(c.at(133) + i * 0.28, 0.8, Easing.in(Easing.quad)));
			const t0 = c.at(139);
			return (
				<>
					{envs.map((h, i) => (h > 0 && h < 1 ? <Symbol key={i} x={c.S(DR.x + 300 * DR.s, 0)[0] + 2000 * h} y={1110 - 700 * h + Math.sin(h * 5 + i) * 40} icon="envelope" k={1} s={1.3} bubble={false} o={1 - h * 0.6} /> : null))}
					<WebCard x={780} y={400} k={c.pop(c.at(137))} title="عيادتك" own s={0.7} checks={c.t < t0 ? 0 : Math.min(4, Math.floor((c.t - t0) / 0.35) + 1)} a={-3} />
				</>
			);
		},
	},
	{
		// 17: you watched to the end to get the answer
		id: '17', word: 142, cam: [DR_CLOSE, {...DR_CLOSE, z: 1.95}],
		scene: (c) => <Clinic c={c} min={1980} dr={{face: faceAt(c, [[-1, {eyes: 'wide', brows: 'worried', mouth: 'flat'}], [143, {eyes: 'open', brows: 'flat', mouth: 'smile'}], [150, {eyes: 'happy', brows: 'flat', mouth: 'grin'}]]), pose: 'us', look: [0, 0], squash: squashAt(c, [142, 150])}} dr2={{face: calm}} />,
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			const qx = hx + 280;
			const qy = hy - 280;
			return (
				<>
					{c.t < c.at(144) && <Symbol x={hx - 280} y={hy - 300} icon="text" text="!" tint={C.red} k={c.pop(c.at(142))} s={1.7} tail={tailTo(hx - 280, hy - 300, hx, hy)} />}
					<Poof x={hx - 280} y={hy - 300} k={poofK(c, c.at(144))} s={1.2} />
					<Symbol x={qx} y={qy} icon={c.t < c.at(150) ? 'question' : 'check'} k={c.t < c.at(150) ? c.pop(c.at(146)) : c.pop(c.at(150))} s={1.8} tail={tailTo(qx, qy, hx, hy)} />
					{c.t >= c.at(150) && [[qx - 120, qy - 90], [qx + 110, qy - 80], [qx + 100, qy + 110]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={0.9} k={(((c.t - c.at(150)) * 30 + i * 6) / 22) % 1} />)}
				</>
			);
		},
	},
	{
		// 18: patients will too, once they can find you
		id: '18', word: 151, in: 'dissolve', cam: [PHONE_CLOSE, {...PHONE_CLOSE, z: 1.68}],
		scene: (c) => <Home c={c} face={faceAt(c, [[-1, calm], [156, {eyes: 'happy', brows: 'none', mouth: 'grin'}]])} tap={tapAt(c, c.at(155))} squash={squashAt(c, [156])} />,
		fx: (c) => (
			<>
				<SearchBar x={560} y={190} k={c.pop(c.at(151))} text="دكتور أسنان" typed={interpolate(c.t, [c.at(151), c.at(152) + 0.4], [0, 1], cl)} s={0.85} />
				<ResultCard x={560} y={345} k={c.pop(c.at(156))} title="عيادتك" rank="١" stars={5} mark="ok" s={0.95} />
			</>
		),
	},
	{
		// 19 K1′: send «موقع» in a message to see your clinic's website
		id: '19', word: 158, in: 'dissolve', cam: [{x: 540, y: 960, z: 1.05}, WIDE],
		scene: (c) => <Clinic c={c} dr={{face: faceAt(c, [[-1, {eyes: 'open', brows: 'flat', mouth: 'smile'}], [166, {eyes: 'happy', brows: 'flat', mouth: 'grin', blush: true}]]), pose: 'hips', look: [0.4, 0], squash: squashAt(c, [166])}} />,
		fx: (c) => {
			const [hx, hy] = c.S(...DR_HEAD);
			const GOOD: [string, number, number, number][] = [['check', hx - 120, hy - 380, 1.6], ['star', hx + 250, hy - 120, 1.1], ['heart', hx - 250, hy + 120, 1.1], ['trophy', hx + 260, hy + 160, 1.2], ['like', hx - 240, hy - 120, 1.1]];
			const t0 = c.at(166) + 0.25;
			return (
				<>
					<Symbol x={hx - 30} y={hy - 330} icon="text" text="موقع" tint="#3D8EE6" k={c.t < c.at(166) ? c.pop(c.at(160)) : 0} s={2} tail={tailTo(hx - 30, hy - 330, hx, hy)} />
					<Symbol x={hx + 170} y={hy - 400} icon="dm" k={c.t < c.at(166) ? c.pop(c.at(161)) : 0} s={1.4} tail={tailTo(hx + 170, hy - 400, hx, hy)} />
					<WebCard x={760} y={620} k={c.pop(c.at(166))} title="عيادتك" own s={0.82} checks={Math.min(4, Math.max(0, Math.floor((c.t - t0) / 0.15) + 1))} a={-3} />
					{GOOD.map(([icon, x, y, sc], i) => (
						<Symbol key={i} x={x} y={y + Math.sin((c.t + i) * 2.2) * 6} icon={icon as 'check'} k={c.pop(t0 + i * 0.15)} s={sc} tail={tailTo(x, y, hx, hy)} />
					))}
					{c.t >= t0 && [[hx - 330, hy - 300], [hx + 340, hy - 330], [hx - 120, hy + 260], [hx + 170, hy + 330], [930, 260]].map(([x, y], i) => <Sparkle key={i} x={x} y={y} s={1} k={(((c.t - t0) * 30 + i * 5) / 24) % 1} />)}
				</>
			);
		},
	},
];

// story actions the picture can't tell by itself (style.md §11): [role, word, seconds after the word, gain]
type A = [string, number, number?, number?];
const T = captions.words;
const ACTIONS: A[] = [
	['page', 9, 0.15], // 01 the calendar turns to ٣٠
	['shimmer', 12, 0, 0.8], // 02 the envelope glows
	['shimmer', 19, 0.1, 0.6], // 02 the clinic sparkles
	['key', 34, 0.05], ['key', 34, 0.3], ['key', 35, 0], ['key', 35, 0.3], // 04 typing «تقويم أسنان»
	['tap', 37], // 05
	['swoosh', 48, 0.45], ['swoosh', 48, 0.8], ['swoosh', 48, 1.15], // 06 searches fly past
	['tap', 50], ['zip', 55, 0.05], // 07 taps, then dashes off
	['stamp', 65, 0.1], // 09 the fingerprint lands
	['swoosh', 70, 0.2, 0.7], ['swoosh', 70, 0.5, 0.7], ['swoosh', 70, 0.8, 0.7], // 09 searches fly into the card
	['tap', 75], // 10 «احجز»
	['tap', 85], // 11 picks a time
	['tick', 94, 0], ['tick', 94, 0.18], ['tick', 94, 0.36], // 11 the clock jumps a day
	['tick', 107, 0], ['tick', 107, 0.22], ['tick', 107, 0.44], ['tick', 107, 0.66], ['tick', 107, 0.88], ['tick', 107, 1.1], // 12 all day
	['swoosh', 133, 0.5, 0.6], ['swoosh', 133, 1.06, 0.6], ['swoosh', 133, 1.62, 0.6], // 16 salary envelopes fly out
	['page', 133, 0.15, 0.6], ['page', 133, 0.82, 0.6], ['page', 133, 1.49, 0.6], // 16 the calendar flips
	['tick', 138, 0], ['tick', 138, 0.24], ['tick', 138, 0.48], ['tick', 138, 0.72], ['tick', 138, 0.96], // 16 the website works all day
	['shimmer', 150, 0.05, 0.7], // 17 the answer
	['key', 151, 0.05], ['key', 151, 0.3], ['key', 152, 0], // 18 typing
	['tap', 155], // 18
	['shimmer', 166, 0.25], // 19
];
export const CUES = ACTIONS.map(([role, w, dt = 0, gain]) => ({role, at: T[w].t + dt, gain}));
