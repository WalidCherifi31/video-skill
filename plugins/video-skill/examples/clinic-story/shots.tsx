// «The empty chair», storyboard v2 (voice first): the biggest thing in each shot is what the voice is saying.
// Vertical film complete; horizontal: 01 and 27 have their own framings (`wide`, `land`), the rest are boxed (StoryFilm BOX).
import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {Badge, Glyph, Tag, TimeRing} from '../../styles/story-telling/components/overlay';
import {Board, Brace, C, cell, DentalChair, Dollhouse, drawSite, FaceCard, Message, OfficeDesk, Puff, Reception, Sign, SiteBoard, VideoCard, WallClock, WeekBoard} from '../../styles/story-telling/components/props';
import {BankCard, Bell, BubbleCard, type Chat, CommentBox, DayTile, drawCall, drawChat, Envelope, FileStack, fit, Grip, InChair, MiniClinic, Phone, PhoneBack, Reader, Tap} from '../../styles/story-telling/components/screens';
import type {Front, Shot} from '../../styles/story-telling/components/StoryFilm';
import {Box, Ground, type Look, PAL, Person, type PersonProps, type V3} from '../../styles/story-telling/components/World';
import type {CueSpec} from '../../styles/story-telling/components/sfx';
import captions from './timing/captions.json';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ramp = (t: number, a: number, d: number, e: (x: number) => number = Easing.inOut(Easing.quad)) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: e});
const out = Easing.out(Easing.cubic), back = Easing.out(Easing.back(1.4));
type At = (w: number) => number;

// cast
const PATIENT: Look = {top: PAL.hero};
const DENTIST: Look = {top: '#8CC4D8', coat: '#F8F6F0', pants: '#5E7C8A', hair: '#4A4F55', mask: '#BFE3EE'};
const FRIEND: Look = {top: '#B9A6D8', coat: '#F8F6F0', pants: '#6B6F86', hair: '#6A4326'};
const NURSE: Look = {top: '#6FA287', pants: '#4C6B5C', hair: '#3A2418', bun: true};

const UP = 2.9, TOP = 5.6; // your clinic: upper floor and its ceiling
const BEFORE_FALL = 19;

const SHY: Look = {top: '#7C9A4E', pants: '#59506B', hair: '#8A5A2E'};

/** How open the narrator's mouth is: it moves only while a word is being spoken. */
const voice = (t: number) => {
	const w = [...captions.words].reverse().find((x) => t >= x.t);
	return w && t < Math.min(w.end, w.t + 0.55) ? 0.25 + 0.75 * Math.abs(Math.sin((t - w.t) * 15 + 0.7)) : 0;
};
const mix = (p: V3, q: V3, u: number): V3 => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u];

/** A person close to the lens: head centre at pixel (x, y), one metre = s px (about 850 = waist up). */
const Near: React.FC<{front: Front; x: number; y: number; s: number; children?: React.ReactNode} & Omit<PersonProps, 'p' | 's'>> = ({front, x, y, s, children, ...o}) => {
	const [X, Y, Z] = front(x, y, s), f = useCurrentFrame();
	// alive: a slow sway, a breath, a blink every 2.6 s
	const sway = Math.sin(f / 19) * 0.012, breath = Math.sin(f / 14) * 0.006, b = (f + 37) % 78;
	return (
		<group position={[X, Y - 1.6 + breath, Z]} rotation={[0, 0, sway]}>
			<Person {...o} headY={(o.headY ?? 0) + Math.sin(f / 23) * 0.03} blink={o.blink ?? (b < 2 || b === 4 ? 0.6 : b < 4 ? 1 : 0)} />
			{children}
		</group>
	);
};

const YourClinic: React.FC<{t: number; at: At; n: number}> = ({t, at, n}) => {
	const waitLook = n === 1 ? ramp(t, at(5), 0.3) : 0;
	const pay = n === 7;
	const toothOn = n >= 25;
	const alone = n === 6 || n === 18 || n === 20, live = n !== 22 || t > at(132);
	const heal = n === 24 ? ramp(t, at(145), 0.35, Easing.out(Easing.back(1.2))) : 0;
	const hung = n === 24 ? ramp(t, at(143), 0.3) : 0;
	return (
		<Dollhouse x0={-1.6} x1={1.6} floors={[[0, 2.7], [UP, TOP]]}>
			<Sign p={[0, 6.28, -1.2]} label="عيادتك" tooth={toothOn} lit={n === 25 ? (t > at(147) ? 1 : 0) : live ? 1 : 0} />
			<WallClock p={[0.45, 5.0, -3.38]} h={pay ? 5 + ramp(t, at(38), at(40) - at(38), Easing.linear) : 5.05} r={0.27} />
			<Box d={[0.62, 0.8, 0.05]} p={[-1.05, 4.75, -3.4]} c="#FFFFFF" round={0.02} />
			<Box d={[0.4, 0.5, 0.02]} p={[-1.05, 4.75, -3.36]} c="#A9D3DC" round={0.02} line={0} />
			{n === 20 ? null : <DentalChair p={[-0.35, UP, -1.75]} s={0.92} lamp={heal > 0.5 || n === 18 ? 1 : 0.5} />}
			{heal > 0 ? <InChair p={[-0.35, UP, -1.7]} s={0.92} look={SHY} drop={(1 - heal) * 0.8} /> : null}
			{alone ? null : heal > 0.5
				? <Person p={[0.82, UP, -1.35]} rotY={-0.85} look={DENTIST} headX={0.25} gaze={[-0.5, -0.5]} handL={[-0.1, 1.15, 0.45]} handR={[0.16, 1.08, 0.45]} />
				: n === 1
				? <Person p={[1.08, UP, -1.5]} rotY={-0.3 - 0.25 * waitLook} look={DENTIST} mood="flat" headY={-0.15 - 0.35 * waitLook} headX={0.18 - 0.5 * waitLook} gaze={[-waitLook, waitLook]} handL={[-0.12, 1.02 + 0.24 * waitLook, 0.3]} handR={[0.1, 0.98, 0.3]} />
				: <Person p={[1.1, UP, -1.5]} rotY={-0.35} look={DENTIST} mood="sad" headX={0.15} headY={-0.2} gaze={[-0.6, -0.4]} armL={{sh: [0.1, 0, -0.75], el: [-1.7, 0, 0.6]}} armR={{sh: [0.1, 0, 0.75], el: [-1.7, 0, -0.6]}} />}
			<WeekBoard p={[-0.65, 1.85, -3.38]} w={1.45} h={0.95} cards={[[0, 0], [1, 1], [3, 0], [4, 2], [1, 0]]}>
				<FaceCard p={cell(2, 1, 1.45, 0.95)} s={0.85} off={n > 2 || (n === 2 && t > at(8))} />
			</WeekBoard>
			<Box d={[0.72, 1.75, 0.06]} p={[1.0, 0.95, -3.4]} c={PAL.wood} round={0.02} />
			{pay
				? <Person p={[-0.35, 0.12, -2.35]} look={NURSE} mood="flat" headX={0.1} headY={0.12} gaze={[0.5, -0.8]} handR={[0.13, 1.36, 0.17]} handL={[-0.2, 0.92, 0.28]} />
				: n === 24
					? (
						<>
							<Person p={[-0.5, 0.06, -2.35]} look={NURSE} mood={hung > 0.5 ? 'smile' : 'flat'} headX={0.06} headY={0.08} gaze={[0.3, -0.7 * (1 - hung)]} handL={mix([-0.22, 1.58, 0.14], [-0.3, 0.96, 0.36], hung)} handR={[0.26, 1.0, 0.36]} />
							<Box d={[0.1, 0.36, 0.1]} p={mix([-0.76, 1.66, -2.15], [-0.84, 1.03, -1.85], hung)} r={[0, 0, 0.1 + 1.45 * hung]} c="#2E363E" round={0.04} />
							<Board p={[0.02, 1.26, -1.52]} w={0.62} h={0.68} t={0.04} r={[-0.12, 0, 0]} k="calls" px={420}
								draw={(x, W, H) => { for (let i = 0; i < 5; i++) { x.fillStyle = '#3E7FE0'; x.beginPath(); x.arc(W * 0.85, H * (0.15 + i * 0.175), H * 0.045, 0, 7); x.fill(); x.fillStyle = '#B9BDB8'; x.fillRect(W * 0.12, H * (0.125 + i * 0.175), W * (0.6 - (i % 3) * 0.1), H * 0.05); } }} />
							{(t > at(143) ? [0.82, -0.82] : []).map((a) => <Box key={a} d={[0.8 * ramp(t, at(143), 0.2) + 0.001, 0.055, 0.03]} p={[0.02, 1.26, -1.47]} r={[-0.12, 0, a]} c="#D8392E" round={0.012} />)}
						</>
					)
					: <Person p={[-0.55, 0, -2.5]} look={NURSE} headY={n === 2 ? 0.5 : 0.1} mood={n === 2 && t > at(10) ? 'flat' : 'smile'} />}
			<Reception p={[-0.35, 0, -1.75]} w={pay ? 2.1 : 1.6} bare={pay || n === 24} />
			{n === 2 ? <Phone p={[0.2, 1.52, -1.5]} s={0.58} k="2" draw={drawChat({title: 'عيادتك', bubbles: []})} /> : null}
			{pay ? ENVELOPES.map(([x, y, r, d], i) => {
				const k = ramp(t, at(i < 4 ? 41 : 42) + d, 0.22, Easing.in(Easing.quad));
				return k > 0 ? <Envelope key={i} p={[x, y + (1 - k) * 1.5, -1.5 + i * 0.03]} r={[-0.12, 0, r + (1 - k) * 0.5]} s={1.02} /> : null;
			}) : null}
		</Dollhouse>
	);
};
/** x, y, tilt, delay after its word («والرواتب» for the first four, «ماشية» for the last). */
const ENVELOPES: [number, number, number, number][] = [[-1.08, 1.12, 0.05, 0], [0.42, 1.12, -0.05, 0.16], [-1.05, 1.42, -0.07, 0.32], [0.39, 1.42, 0.06, 0.46], [0.43, 1.72, -0.06, 0.02]];

/** A building that turns out to be a painted set: `fall` 0–1 flattens it and tips it outwards over its wooden brace. */
const StageSet: React.FC<{fall: number; side: -1 | 1; x: number; children: React.ReactNode}> = ({fall, side, x, children}) => {
	const flat = interpolate(fall, [0, 0.18], [1, 0.1], cl);
	const tip = interpolate(fall, [0.12, 1], [0, 1.5], {...cl, easing: Easing.in(Easing.quad)});
	return (
		<>
			<Brace p={[x, 0, -3.9]} h={3.1} w={2.0} lean={side} />
			{tip < 1.45 ? (
				<group position={[x + side * (1.7 - 0.9 * Math.min(1, fall * 1.1)), 0, -1.5]} rotation={[0, 0, -side * tip]}>
					<group scale={[1, 1, flat]}><group position={[-x - side * 1.7, 0, 1.5]}>{children}</group></group>
				</group>
			) : null}
		</>
	);
};

const Office: React.FC = () => (
	<Dollhouse x0={-5.1} x1={-2.3} floors={[[0, 2.7]]} inner={['#E6DCC4']} outer="#D9C7A4">
		<Box d={[0.9, 0.8, 0.06]} p={[-4.35, 1.75, -3.4]} c={PAL.frame} round={0.02} />
		<Box d={[0.76, 0.66, 0.06]} p={[-4.35, 1.75, -3.37]} c={PAL.glass} round={0.01} line={0} />
		<WallClock p={[-2.85, 2.1, -3.38]} h={5.1} r={0.2} />
		<OfficeDesk p={[-4.1, 0, -1.9]} files={5} />
	</Dollhouse>
);

/** 08: last week's page swings down over the board, then his card lands on it. */
const OtherClinic: React.FC<{t?: number; at?: At; n?: number}> = ({t = 0, at, n = 0}) => (
	<Dollhouse x0={2.3} x1={5.1} floors={[[0, 2.7]]} inner={['#E4E2F0']} outer="#CFC6DB">
		<WeekBoard p={[4.15, 1.75, -3.38]} w={1.45} h={0.95} cards={[[0, 1], [2, 0], [4, 0]]} head="#7A6BA8" />
		{n === 8 && at ? (
			<group position={[4.15, 1.75 + 0.475, -3.32]} rotation={[-2.6 * (1 - ramp(t, at(44), 0.4, back)), 0, 0]}>
				{t > at(44) ? (
					<WeekBoard p={[0, -0.475, 0]} w={1.45} h={0.95} cards={[[0, 0], [1, 2], [3, 1], [4, 2], [3, 0]]} head="#7A6BA8">
						{t > at(48) ? <FaceCard p={[...cell(2, 1, 1.45, 0.95).slice(0, 2), 0.1 + 0.5 * (1 - ramp(t, at(48), 0.2, out))] as V3} s={0.95 + 1.6 * (1 - ramp(t, at(48), 0.2, out))} /> : null}
					</WeekBoard>
				) : null}
			</group>
		) : null}
		<Reception p={[3.5, 0, -1.8]} w={1.6} c="#7A6BA8" />
	</Dollhouse>
);

/** 27: another clinic on the free plot, with its own empty chair. */
const FriendClinic: React.FC = () => (
	<Dollhouse x0={-5.1} x1={-2.3} floors={[[0, 2.7]]} inner={['#EFE9DA']} outer="#E2D6BC">
		<WallClock p={[-3.55, 2.15, -3.38]} h={5.4} r={0.24} />
		<DentalChair p={[-4.4, 0, -1.8]} s={1.0} c="#A9B2B8" cd="#87929A" lamp={0.3} />
	</Dollhouse>
);

const MINIS: [number, string, string][] = [[-15.7, '#CFC6DB', '#7A6BA8'], [-14, PAL.wall, C.brand], [-12.3, '#E3CDB4', '#C2703D']];

// what is on the phones
const ASK: Chat['bubbles'] = [{text: 'تذكير بموعدك', sub: 'الثلاثاء ٥:٠٠'}, {text: 'وقت ثاني', me: true}];

export const world = (t: number, at: At, shot: string, front: Front, land: boolean) => {
	const n = Number(shot);
	const fallA = ramp(t, at(104), 2.0, Easing.linear), fallB = ramp(t, at(107), 1.25, Easing.linear);
	return (
		<>
			<Ground rooms={[]} />
			<Box d={[48, 0.06, 0.86]} p={[0, 0, -0.45]} c="#CFC8B6" round={0.01} line={0} />
			<YourClinic t={t} at={at} n={n} />
			{n < BEFORE_FALL ? (
				<>
					<Brace p={[-3.7, 0, -3.9]} h={3.1} w={2.0} lean={-1} /><Office />
					<Brace p={[3.7, 0, -3.9]} h={3.1} w={2.0} /><OtherClinic t={t} at={at} n={n} />
				</>
			) : n < 21 ? (
				<>
					<StageSet fall={fallA} side={-1} x={-3.7}><Office /></StageSet>
					<StageSet fall={fallB} side={1} x={3.7}><OtherClinic /></StageSet>
					<Puff p={[-4.4, 0, -0.7]} k={ramp(t, at(104) + 1.2, 1.6, Easing.linear)} s={1.2} />
					<Puff p={[4.6, 0, -0.7]} k={ramp(t, at(107) + 0.55, 1.5, Easing.linear)} s={1.2} />
				</>
			) : null}
			{n >= 27 ? <FriendClinic /> : null}
			{n === 14 ? MINIS.map(([x, wall, sign], i) => {
				const k = ramp(t, at(78) + i * 0.09, 0.28, back), m = ramp(t, at(79) + i * 0.05, 0.45, out);
				return (
					<group key={x}>
						<MiniClinic p={[x, 0, -1.6]} k={k} wall={wall} sign={sign} />
						{m > 0 ? <Message p={[x, 1.7 + 1.0 * m, -0.9]} label="تذكير" s={Math.max(0.05, 1.75 * m)} /> : null}
					</group>
				);
			}) : null}
			<Foreground n={n} t={t} at={at} front={front} land={land} />
		</>
	);
};

const Foreground: React.FC<{n: number; t: number; at: At; front: Front; land: boolean}> = ({n, t, at, front, land}) => {
	if (n === 1) {
		const k = ramp(t, at(1), 0.3, back), w = Math.sin((t - at(1)) * 11) * 0.09;
		return k > 0 ? (
			<Near front={front} {...(land ? {x: -260 + 760 * k, y: 560, s: 640} : {x: -260 + 600 * k, y: 1120, s: 860})} look={PATIENT} rotY={0.28} headY={0.12} mood="smile" mouth={voice(t)} gaze={[0.7, 0.5]} blush={0.5} handR={[0.5 + w, 1.66, 0.12]} handL={[-0.34, 0.75, 0.05]} />
		) : null;
	}
	if (n === 11) {
		const shy = ramp(t, at(63), 0.3), away = ramp(t, at(64), 0.35);
		const h: V3 = [0.28 + 0.08 * away, 1.36 - 0.1 * away, 0.28 + 0.1 * away];
		return (
			<Near front={front} x={540} y={850 + 20 * shy} s={1230} look={PATIENT} mood={shy > 0.5 ? 'sad' : 'flat'} mouth={shy > 0.5 ? 0 : voice(t)} rotY={-0.04} headY={-0.24 * away} headX={0.1 * shy} gaze={[-0.9 * away, -0.7 * shy]} blush={1.35 * shy} shrug={shy} handR={h} handL={[-0.3, 0.8, 0.1]}>
				<PhoneBack p={[h[0] + 0.02, h[1] + 0.1, h[2] + 0.02]} s={0.15} r={[0, -0.5, -0.2 - 0.25 * away]} />
			</Near>
		);
	}
	if (n === 17) {
		const replied = t >= at(91), flip = ramp(t, at(94), 0.4), [x, y, z] = front(735, 700, 560);
		return (
			<>
				<Phone p={[x, y, z]} k="17" draw={drawChat({title: 'عيادة ثانية', head: '#7A6BA8', bubbles: ASK, reply: 'none'})} s={1.0} />
				<group position={[x, y, z]}><BubbleCard text="تغيّر موعدك" y={-0.075} k={ramp(t, at(91), 0.22, back)} /></group>
				<DayTile p={[x, y - 0.62, z + 0.12]} s={0.8} from="الثلاثاء" to="الخميس" k={flip} />
				<Near front={front} x={262} y={1010} s={800} look={PATIENT} rotY={0.4} headY={0.3} mood={replied ? 'open' : 'smile'} gaze={[0.9, 0.5]} handR={[0.46, 1.1, 0.25]} handL={[-0.3, 0.78, 0.1]} />
			</>
		);
	}
	if (n === 19) {
		const k = ramp(t, at(104), 0.4, back), open = ramp(t, at(107), 0.3, back);
		return (
			<Near front={front} x={540} y={1960 - 820 * k} s={800} look={PATIENT} mood="smile" mouth={voice(t)} handL={[-0.36 - 0.24 * open, 0.95 + 0.35 * open, 0.25]} handR={[0.36 + 0.24 * open, 0.95 + 0.35 * open, 0.25]} />
		);
	}
	if (n === 21) {
		const give = ramp(t, at(118), 0.35, out), up = ramp(t, at(122), 0.4, back);
		const slots = Math.round(6 * ramp(t, at(126), 0.75, Easing.linear)), [x, y, z] = front(752, 1230, 450);
		const h: V3 = [-0.03, 0.98 + 0.12 * give, 0.4];
		return (
			<>
				{up > 0 ? <group position={[x, y - 1.5 * (1 - up), z]}><SiteBoard p={[0, 0, 0]} filled={slots} rotY={-0.06} /></group> : null}
				<Near front={front} x={262} y={1010} s={800} look={PATIENT} rotY={0.12} headY={up > 0.5 ? 0.35 : 0} gaze={up > 0.5 ? [0.8, 0.2] : [0, 0]} mood="smile" mouth={voice(t)} handL={h} handR={up > 0.5 ? [0.56, 1.32, 0.2] : [0.3, 0.78, 0.1]}>
					<Phone p={[h[0], h[1] + 0.1, h[2] + 0.1]} s={0.23} k="21" draw={drawChat({title: 'عيادتك', bubbles: [{text: 'تذكير بموعدك', sub: 'الثلاثاء ٥:٠٠'}, {text: 'وقت ثاني', me: true}]})} r={[0, 0, 0.08]} />
				</Near>
			</>
		);
	}
	if (n === 25) {
		const box = ramp(t, at(149), 0.3, back), full = 'موعد', c = Math.min(4, Math.max(0, Math.ceil(((t - at(150)) / 0.36) * 4)));
		const [x, y, z] = front(540, 610, 420), up = t < at(149);
		return (
			<>
				{box > 0 ? <CommentBox p={[x, y, z]} s={Math.max(0.01, box)} typed={full.slice(0, c)} sent={t >= at(151) + 0.1} /> : null}
				<Near front={front} x={540} y={1060} s={820} look={PATIENT} mood="smile" mouth={voice(t)} headX={up ? -0.05 : -0.12} gaze={up ? [0, 0] : [0, 0.9]} handL={up ? [-0.52, 1.6, 0.1] : [-0.2, 1.06, 0.36]} handR={up ? [0.3, 0.78, 0.1] : [0.5, 1.62, 0.15]} />
			</>
		);
	}
	if (n === 27) {
		const k = ramp(t, at(160), 0.32, out), drop = ramp(t, at(162) + 0.1, 0.3), h: V3 = [-0.26 - 0.17 * k, 0.82 + 0.43 * k, 0.36];
		const spot = land ? {x: 1480, y: 480, s: 640} : {x: 800, y: 1010, s: 800};
		const person = front(spot.x, spot.y, spot.s), phone: V3 = [person[0] + h[0] - 0.04, person[1] - 1.6 + h[1] + 0.2, person[2] + h[2] + 0.14];
		const [a, b] = land ? [front(-260, 200, 480), front(610, 400, 480)] : [front(-260, 420, 620), front(400, 660, 620)];
		const c = mix(mix(a, b, k), [phone[0], phone[1], phone[2] + 0.08], drop);
		return (
			<>
				<Near front={front} {...spot} look={FRIEND} rotY={-0.25} headY={k > 0.1 ? -0.3 : 0.05} gaze={k > 0.1 ? [-0.8, 0.1 - 0.5 * drop] : [0, 0]} mood={k > 0.1 ? 'open' : 'flat'} handL={h} handR={[0.34, 0.78, 0.1]} />
				<Phone p={phone} s={0.36} k="27" r={[0, 0, 0.06]} draw={(g, W, H) => { g.fillStyle = '#39434C'; g.fillRect(W * 0.05, W * 0.05, W * 0.9, H - W * 0.1); }} />
				{k > 0 ? <VideoCard p={c} s={1.15 - 0.62 * drop} r={[0, 0, 0.35 * (1 - k) + 0.06]} /> : null}
			</>
		);
	}
	// ---- 02–10 ----
	if (n === 2) {
		const k = ramp(t, at(11), 0.35, back);
		return k > 0 ? <Near front={front} x={1330 - 560 * k} y={1120} s={820} look={PATIENT} rotY={-0.15} headY={-0.1} mood="smile" mouth={voice(t)} handL={[-0.4, 1.28 + 0.4 * ramp(t, at(12), 0.25, out), 0.28]} handR={[0.32, 0.76, 0.08]} /> : null;
	}
	if (n === 3) {
		const point = ramp(t, at(13), 0.25, out), fall = ramp(t, at(17), 0.17, Easing.in(Easing.quad)), hit = t > at(17) + 0.07 ? Math.exp(-(t - at(17)) * 9) * Math.sin((t - at(17)) * 40) : 0;
		const cal = front(285, 560, 470), desk = front(540, 1560, 760);
		return (
			<>
				<TodayPage p={cal} />
				<Near front={front} x={600} y={930 + 8 * hit} s={800} look={PATIENT} rotY={-0.1} headY={fall > 0.5 ? 0 : -0.35 * point} gaze={fall > 0.5 ? [0, 0.5] : [-0.9 * point, 0.5 * point]} mood="smile" mouth={fall > 0.5 ? 0 : voice(t)} handL={fall > 0.5 ? [-0.5, 0.95, 0.2] : [-0.3 - 0.2 * point, 0.9 + 0.75 * point, 0.15]} handR={[0.45, 0.92, 0.25]} />
				<Box d={[2.4, 0.16, 0.8]} p={[desk[0], desk[1] - 0.08, desk[2] + 0.35]} c={PAL.wood} round={0.03} line={4} />
				<Box d={[2.4, 1.6, 0.1]} p={[desk[0], desk[1] - 0.95, desk[2] + 0.62]} c="#6E4526" round={0.02} line={0} />
				{t > at(17) ? <FileStack p={[desk[0] + 0.07, desk[1] + (1 - fall) * 2.4, desk[2] + 0.42]} n={8} w={0.8} /> : null}
			</>
		);
	}
	if (n === 4) {
		const up = ramp(t, at(18), 0.3, out) - ramp(t, at(21), 0.3), wave = ramp(t, at(23), 0.2), sorry = t > at(20) && t < at(21);
		const h: V3 = [0.27 + 0.02 * up, 0.98 + 0.58 * up, 0.34 - 0.16 * up], clock = front(835, 610, 800);
		return (
			<>
				<WallClock p={clock} h={5.1 + 3 * ramp(t, at(23), 0.65)} r={0.24} />
				<Near front={front} x={460} y={950} s={930} look={PATIENT} rotY={0.1} headY={wave > 0.5 ? 0.15 : 0.05} gaze={wave > 0.5 ? [0.6, 0.6] : up > 0.5 ? [0.5, 0.2] : [0.3, -0.7]} mood={sorry ? 'open' : wave > 0.5 ? 'smile' : 'flat'} mouth={t > at(22) ? voice(t) : 0} blush={sorry ? 0.8 : 0} handR={h} handL={[-0.34 - 0.08 * wave, 0.82 + 0.5 * wave + (wave > 0 ? Math.sin(t * 13) * 0.06 : 0), 0.22]}>
					<PhoneBack p={[h[0] + 0.03, h[1] + 0.06, h[2] + 0.05]} s={0.15} r={[0, -0.5 + 1.3 * up, -0.15]} />
				</Near>
			</>
		);
	}
	if (n === 5) {
		const flip = ramp(t, at(27), 0.3), ringing = t > at(25) && flip === 0, [x, y, z] = front(540, 1010, 800), hop = Math.abs(Math.sin((t - at(25)) * 13));
		return (
			<>
				<Near front={front} x={540} y={480} s={560} look={PATIENT} mood="flat" headX={0.22} gaze={flip > 0 ? [0.9, 0.2] : [0, -1]} blush={0.6 * flip} handL={[-0.42, 0.72 + 0.1 * flip, 0.34]} handR={[0.42, 0.72 + 0.1 * flip, 0.34]} />
				<group position={[x, y + (ringing ? 0.03 * hop : 0.25 * Math.sin(flip * Math.PI)), z]} rotation={[0, Math.PI * flip, ringing ? Math.sin((t - at(25)) * 62) * 0.045 : 0]} scale={0.49}>
					<Phone p={[0, 0, 0]} k="5" draw={drawCall('عيادتك')} />
					<group rotation={[0, Math.PI, 0]}><PhoneBack p={[0, 0, 0.02]} /></group>
				</group>
			</>
		);
	}
	if (n === 6) {
		const open = ramp(t, at(33), 0.25, back), up = ramp(t, at(37), 0.25, out), three = t > at(34), clock = t > at(37), [x, y, z] = front(395, 470, 430);
		return (
			<>
				<Near front={front} x={790} y={1030} s={780} look={DENTIST} rotY={-0.2} headY={open > 0.5 ? 0 : -0.35} gaze={open > 0.5 ? [0, 0] : [-0.8, -0.3]} mood={open > 0.5 ? 'sad' : 'flat'} mouth={open > 0.5 ? voice(t) : 0} handL={[-0.3 - 0.2 * up, 0.86 + 0.72 * up, 0.25]} handR={[0.3 + 0.06 * up, 0.86 + 0.62 * up, 0.25]} />
				{open > 0 ? (
					<group position={[x, y, z]} scale={Math.max(0.02, open)}>
						<Box d={[0.22, 0.22, 0.06]} p={[0.5, -0.46, -0.02]} r={[0, 0, 0.78]} c="#FFFFFF" round={0.02} line={4} />
						<Board p={[0, 0, 0]} w={1.6} h={0.98} t={0.08} c="#FFFFFF" round={0.07} px={420} k={`says-${three}-${clock}`} line={4} draw={drawComplaint(three, clock)} />
					</group>
				) : null}
			</>
		);
	}
	if (n === 9) {
		const typing = t < at(54), go = ramp(t, at(54), 0.35, out), h: V3 = [0.06, 1.1, 0.42], j = typing ? Math.sin(t * 24) * 0.012 : 0;
		const a = front(430, 1260, 900), b = front(650, 480 - 60 * ramp(t, at(54) + 0.3, 0.8), 700);
		return (
			<>
				<Near front={front} x={400} y={1000} s={860} look={PATIENT} rotY={0.1} headX={0.2 * (1 - go)} headY={0.22 * go} gaze={[0.15 + 0.6 * go, -0.9 + 1.6 * go]} mood="smile" handL={[h[0] - 0.12, h[1] - 0.05 + j, h[2] + 0.02]} handR={[h[0] + 0.14, h[1] - 0.05 - j, h[2] + 0.02]}>
					<PhoneBack p={[h[0], h[1] + 0.06, h[2] + 0.03]} s={0.16} r={[-0.25, 0, 0]} />
				</Near>
				{go > 0 ? <Message p={mix(a, b, go)} label="مو ياي" s={0.3 + 1.0 * go} r={[0, 0, -0.06]} w={0.8} /> : null}
			</>
		);
	}
	if (n === 10) {
		const told = ramp(t, at(57), 0.22, back), [lx, ly, lz] = front(215, 560, 330), [rx, ry, rz] = front(865, 560, 330);
		return (
			<>
				<Phone p={[lx, ly, lz]} k="10l" draw={drawChat({title: 'عيادتك', bubbles: []})} r={[0, 0.16, 0]} />
				<group position={[rx, ry, rz]} rotation={[0, -0.16, 0]}><Phone p={[0, 0, 0]} k="10r" draw={drawChat({title: 'عيادة ثانية', head: '#7A6BA8', bubbles: []})} /><BubbleCard text="مو ياي" y={0.53} k={told} /></group>
				<Near front={front} x={540} y={1070} s={760} look={PATIENT} headY={t > at(58) ? -0.35 : t > at(57) ? 0.35 : 0} gaze={t > at(58) ? [-0.8, 0.5] : t > at(57) ? [0.8, 0.5] : [0, 0]} mood="smile" mouth={voice(t)} handL={t > at(58) ? [-0.52, 1.35, 0.2] : [-0.32, 0.8, 0.12]} handR={t > at(57) && t <= at(58) ? [0.52, 1.35, 0.2] : [0.32, 0.8, 0.12]} />
			</>
		);
	}
	// ---- 12–18 ----
	if (n === 12) {
		const k = ramp(t, at(69), 0.35, back), shut = ramp(t, at(71), 0.35), [x, y, z] = front(765, 720, 400);
		return k > 0 ? (
			<>
				{shut < 0.97 ? <group position={[x, y - 2.6 * (1 - k), z]} scale={[1, Math.max(0.02, 1 - shut), 1]}><Phone p={[0, 0, 0]} k={`12-${shut > 0.15}`} draw={drawCall('عيادة ثانية', shut <= 0.15)} r={[0, 0, 0.04]} /></group> : null}
				<Near front={front} x={-200 + 520 * k} y={1060} s={800} look={PATIENT} rotY={0.15 - 0.1 * shut} headY={0.25 * (1 - shut)} headX={-0.12 * shut} gaze={[0.8 * (1 - shut), 0.4]} mood="smile" handL={mix([-0.36, 0.8, 0.1], [-0.12, 1.06, 0.3], shut)} handR={mix([0.42, 1.2, 0.3], [0.14, 1.1, 0.3], shut)} />
			</>
		) : null;
	}
	if (n === 13) {
		const on = t > at(76), [x, y, z] = front(540, 830, 540);
		return (
			<group position={[x, y, z]} rotation={[0, 0, -0.03]}>
				<Grip />
				<Phone p={[0, 0, 0]} k={`13-${on}`} draw={drawChat({title: 'عيادة ثانية', head: on ? '#25A566' : '#8E9692', bubbles: [], reply: 'none'})} />
				<BubbleCard text="تذكير بموعدك" sub="الثلاثاء ٥:٠٠" y={0.45 + 0.9 * (1 - ramp(t, at(75), 0.2, out))} k={t > at(75) ? 1.12 : 0} />
			</group>
		);
	}
	if (n === 14) {
		const nod = t < at(78) ? Math.sin(Math.max(0, t - at(77)) * 11) * 0.16 : 0;
		return <Near front={front} x={540} y={1170} s={740} look={PATIENT} headX={nod} mood="smile" mouth={voice(t)} gaze={t > at(78) ? [0, 0.9] : [0, 0]} handL={t > at(78) ? [-0.54, 1.3, 0.2] : [-0.32, 0.8, 0.12]} handR={t > at(78) ? [0.54, 1.3, 0.2] : [0.32, 0.8, 0.12]} />;
	}
	if (n === 15) {
		const [x, y, z] = front(540, 830, 540), b = front(905, 290, 470), u = t - at(82), tap = ramp(t, at(83), 0.18, out), dead = t > at(83) ? Math.exp(-(t - at(83)) * 8) * Math.sin((t - at(83)) * 50) * 0.03 : 0;
		return (
			<>
				<group position={[x + dead, y, z]}>
					<Phone p={[0, 0, 0]} k="15" draw={drawChat({title: 'عيادتك', bubbles: [{text: 'تذكير بموعدك', sub: 'الثلاثاء ٥:٠٠'}], reply: 'off'})} />
					{tap > 0 ? <Tap at={[0.1, -0.79]} k={tap - 0.12 * Math.max(0, Math.sin((t - at(83)) * 16)) * (t > at(83) ? 1 : 0)} /> : null}
				</group>
				<Bell p={b} ring={u > 0 ? Math.exp(-u * 5) * Math.sin(u * 30) * 0.5 : 0} s={0.85} />
			</>
		);
	}
	if (n === 16) {
		const lit = t > at(86), tap = ramp(t, at(88), 0.16, out) - ramp(t, at(89), 0.25), [x, y, z] = front(540, 830, 540), glow = lit ? 1 + 0.05 * Math.exp(-(t - at(86)) * 5) : 1;
		return (
			<group position={[x, y, z]} rotation={[0, 0, 0.04]} scale={glow}>
				<Grip />
				<Phone p={[0, 0, 0]} k={`16-${lit}`} draw={drawChat({title: 'عيادة ثانية', head: '#7A6BA8', bubbles: [{text: 'تذكير بموعدك', sub: 'الثلاثاء ٥:٠٠'}], reply: lit ? 'on' : 'off'})} />
				<BubbleCard text="وقت ثاني" me y={0.17 - 0.8 * (1 - ramp(t, at(89), 0.25, out))} k={t > at(89) ? 0.35 + 0.8 * ramp(t, at(89), 0.25, back) : 0} />
				{tap > 0 ? <Tap at={[0.05, -0.79]} k={tap} /> : null}
			</group>
		);
	}
	// ---- 20–26 ----
	if (n === 20) {
		const show = ramp(t, at(114), 0.35, back), yes = ramp(t, at(116), 0.22, back), pat = t < at(114) ? Math.max(0, Math.sin((t - at(111)) * 9)) * 0.05 : 0;
		const c = front(370, 1330, 390), p = front(345, 790 + 1100 * (1 - show), 500);
		return (
			<>
				<group position={[c[0] - 4 * show, c[1], c[2]]} scale={[-1, 1, 1]}><DentalChair p={[0, 0, 0]} lamp={t > at(112) && show < 0.5 ? 1 : 0.4} /></group>
				<Near front={front} x={800} y={980} s={780} look={PATIENT} rotY={-0.15} headY={show > 0.5 ? 0 : -0.25} gaze={show > 0.5 ? [0, 0] : [-0.8, -0.3]} mood="smile" mouth={voice(t)} handL={show > 0.5 ? [-0.46, 1.14, 0.3] : [-0.44, 1.14 + pat, 0.22]} handR={[0.32, 0.78, 0.1]} />
				{show > 0 ? <group position={p} rotation={[0, 0.1, 0.03]}><Phone p={[0, 0, 0]} k="20" draw={drawChat({title: 'التذكير', bubbles: ASK, reply: 'none'})} /><BubbleCard text="تغيّر موعدك" y={-0.075} k={yes * 1.08} /></group> : null}
			</>
		);
	}
	if (n === 22) {
		// payment and calendar hold the centre; they step aside when the voice reaches the website
		const pay = ramp(t, at(128), 0.18, out), paid = t > at(128) + 0.2, page = ramp(t, at(130), 0.3), live = t > at(132), away = ramp(t, at(129), 0.2), u = ramp(t, at(131), 0.35, out);
		const site = front(752, 1230 + 1500 * (1 - ramp(t, at(131), 0.4, back)), 450), r = mix(front(540, 1010, 520), front(240, 1060, 520), u), d = mix(front(540, 395, 440), front(232, 625, 440), u), g = 1.3 - 0.3 * u;
		const from: V3 = [r[0] - 1.9, r[1] + 0.2, r[2] + 0.2], card: V3 = [r[0] + 0.02, r[1] + 0.4 * g, r[2] + 0.2];
		return (
			<>
				{u > 0 ? <SiteBoard p={site} filled={live ? 6 : 0} rotY={-0.06} on={live} /> : null}
				<Reader p={r} s={g} paid={paid} />
				{away < 1 ? <BankCard p={mix(mix(from, card, pay), from, away)} s={1.25} r={[0, 0, 0.25 - 0.2 * pay]} /> : null}
				{t > at(129) ? <DayTile p={d} s={(1.15 - 0.39 * u) * ramp(t, at(129), 0.2, back)} from="الأحد" to="الاثنين" k={page} /> : null}
			</>
		);
	}
	if (n === 23) {
		const shy = ramp(t, at(134), 0.3), send = ramp(t, at(136), 0.45, Easing.inOut(Easing.quad)), mv = ramp(t, at(139), 0.35);
		const h: V3 = [0.3 + 0.06 * shy, 1.24 - 0.04 * shy, 0.32 + 0.06 * shy], b = front(715, 500, 420), a = front(640, 1230, 800), c1 = cell(1, 1), c2 = cell(3, 1);
		return (
			<>
				<WeekBoard p={b} w={1.7} h={1.1} cards={[[0, 0], [2, 2], [4, 0], [0, 2]]} mark={mv > 0.9 ? 3 : undefined}><FaceCard p={[c1[0] + (c2[0] - c1[0]) * mv, c1[1] + 0.14 * Math.sin(mv * Math.PI), 0.1]} s={1.15} /></WeekBoard>
				<Near front={front} x={360} y={1060} s={830} look={SHY} rotY={0.1} headY={send > 0.3 ? 0.25 : -0.2 * shy} gaze={send > 0.3 ? [0.6, 0.7] : [-0.8 * shy, -0.5 * shy]} mood={send > 0.5 ? 'smile' : 'sad'} blush={1.3 * shy * (1 - 0.5 * send)} shrug={shy * (1 - send)} handR={h} handL={[-0.32, 0.8, 0.1]}>
					<PhoneBack p={[h[0] + 0.03, h[1] + 0.08, h[2] + 0.04]} s={0.16} r={[0, -0.45, -0.15]} />
				</Near>
				{send > 0 && mv < 0.3 ? <Message p={[...mix(a, [b[0] + c1[0], b[1] + c1[1], b[2] + 0.4], send)] as V3} label="وقت ثاني" w={0.9} s={0.85 - 0.25 * send} /> : null}
			</>
		);
	}
	if (n === 26) {
		const open = ramp(t, at(155), 0.4, out), [x, y, z] = front(540, 850, 540);
		return (
			<group position={[x, y, z]} rotation={[0, 0, -0.03]}>
				<Grip />
				<Phone p={[0, 0, 0]} k="26" draw={drawChat({title: 'عيادتك', bubbles: [], reply: 'on'})} />
				<BubbleCard text="التفاصيل" sub="موقع + تذكير" y={0.45} k={1.12 * ramp(t, at(154), 0.22, back)} />
				{open > 0 ? <group position={[0, -0.1 * (1 - open), 0.14]} scale={Math.max(0.03, open)}><Phone p={[0, 0, 0]} k="26-site" draw={drawSite(0)} /></group> : null}
			</group>
		);
	}
	return null;
};

/** 03: his own calendar, today circled in red. */
const TodayPage: React.FC<{p: V3}> = ({p}) => (
	<Board p={p} w={0.95} h={1.05} t={0.06} k="today" px={420} line={4}
		draw={(x, W, H) => {
			x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, W, H); x.fillStyle = C.brand; x.fillRect(0, 0, W, H * 0.23);
			fit(x, 'اليوم', W / 2, H * 0.12, W * 0.8, H * 0.15, '#FFFFFF', 'center');
			for (let i = 0; i < 20; i++) { x.fillStyle = '#D3D8D4'; x.fillRect(W * (0.09 + (i % 5) * 0.175), H * (0.32 + Math.floor(i / 5) * 0.165), W * 0.12, H * 0.105); }
			x.strokeStyle = '#D8392E'; x.lineWidth = W * 0.035; x.beginPath(); x.ellipse(W * 0.5, H * 0.54, W * 0.125, H * 0.115, -0.1, 0, 6.6); x.stroke();
		}} />
);
/** 06: what the dentist says: people, then a crossed-out clock. */
const drawComplaint = (people: boolean, clock: boolean) => (x: CanvasRenderingContext2D, W: number, H: number) => {
	// he is talking, nothing named yet
	if (!people) for (let i = 0; i < 3; i++) { x.fillStyle = '#9AA39F'; x.beginPath(); x.arc(W * (0.65 - i * 0.15), H * 0.5, W * 0.035, 0, 7); x.fill(); }
	if (people) for (let i = 0; i < 3; i++) {
		const X = W * (0.88 - i * 0.165), c = ['#D8664A', '#5E8FB8', '#7C9A4E'][i];
		x.strokeStyle = C.ink; x.lineWidth = 7; x.fillStyle = c; x.beginPath(); x.arc(X, H * 0.76, W * 0.07, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
		x.fillStyle = PAL.skin; x.beginPath(); x.arc(X, H * 0.42, W * 0.052, 0, 7); x.fill(); x.stroke();
	}
	if (clock) {
		const X = W * 0.235, Y = H * 0.5, r = H * 0.31;
		x.fillStyle = '#FFFFFF'; x.strokeStyle = C.ink; x.lineWidth = 11; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.stroke(); x.lineCap = 'round';
		x.beginPath(); x.moveTo(X, Y - r * 0.6); x.lineTo(X, Y); x.lineTo(X + r * 0.45, Y + r * 0.25); x.stroke();
		x.strokeStyle = '#D8392E'; x.lineWidth = 24; x.beginPath(); x.moveTo(X - r * 1.05, Y + r * 1.05); x.lineTo(X + r * 1.05, Y - r * 1.05); x.stroke();
	}
};


export const SHOTS: Shot[] = [
	{id: '01', word: 0, cam: [{x: 0, y: 4.0, w: 2.85}, {x: 0.02, y: 2.95, w: 3.75}], wide: [{x: 0, y: 4.38, w: 8.0}, {x: -1.7, y: 3.75, w: 10.2}], marks: (c) => <Tag at={c.land ? [500, 335] : [370, 820]} text="المريض" frame={c.frame} from={c.at(2)} size={58} />},
	{id: '02', word: 7, cam: [{x: 0.65, y: 1.3, w: 2.2}, {x: 0.25, y: 1.35, w: 2.5}], marks: (c) => { const p = c.px([0.45, 2.0, -1.4]); return <Badge at={p} kind="no" frame={c.frame} from={c.at(10)} size={150} />; }},
	{id: '03', word: 13, cam: [{x: -3.7, y: 1.3, w: 3.0}, {x: -3.7, y: 1.3, w: 2.7}], marks: (c) => <Tag at={[720, 600]} text="شغل" frame={c.frame} from={c.at(17)} size={84} />},
	{id: '04', word: 18, cam: [{x: -3.7, y: 1.3, w: 2.8}, {x: -3.6, y: 1.35, w: 2.5}], marks: (c) => <Tag at={[380, 560]} text="عقب شوي" frame={c.frame} from={c.at(23)} size={76} />},
	{id: '05', word: 25, cam: [{x: -3.7, y: 1.3, w: 2.9}, {x: -3.7, y: 1.3, w: 2.6}], marks: (c) => <Badge at={[830, 700]} kind="no" frame={c.frame} from={c.at(28)} size={150} />},
	{id: '06', word: 29, cam: [{x: 0.25, y: 2.9, w: 3.5}, {x: 0.25, y: 3.0, w: 3.2}], marks: (c) => c.frame < c.at(33) ? <Tag at={c.px([-0.62, 4.6, -1.4])} text="الكرسي" frame={c.frame} from={c.at(32)} size={66} /> : null},
	{id: '07', word: 38, cam: [{x: 0, y: 3.95, w: 3.5}, {x: -0.2, y: 1.0, w: 3.05}], marks: (c) => {
		const left = 1 - ramp(c.t, c.at(38) / 30, (c.at(40) - c.at(38)) / 30 + 0.1, Easing.linear), p = c.px([-0.55, 4.72, -1.2]);
		return (
			<>
				{c.frame < c.at(41) ? <><TimeRing at={p} left={Math.max(0.001, left)} frame={c.frame} from={c.at(38) - 2} size={330} />
				<Tag at={[p[0], p[1] + 215]} text="ساعة" frame={c.frame} from={c.at(38)} size={58} />
				<Badge at={[p[0] + 165, p[1] - 120]} kind="no" frame={c.frame} from={c.at(39)} /></> : null}
				<Tag at={c.px([-0.35, 2.28, -1.5])} text="الرواتب" frame={c.frame} from={c.at(41)} size={64} />
			</>
		);
	}},
	{id: '08', word: 43, cam: [{x: 4.13, y: 1.55, w: 0.95}, {x: 3.75, y: 1.0, w: 3.5}], marks: (c) => c.frame < c.at(49) ? <Tag at={[540, 330]} text="قبلها بأسبوع" frame={c.frame} from={c.at(44)} size={76} /> : <Tag at={[540, 330]} text="عيادة ثانية" frame={c.frame} from={c.at(49)} size={76} />},
	{id: '09', word: 51, cam: [{x: -3.7, y: 1.3, w: 2.9}, {x: -3.7, y: 1.3, w: 2.6}], marks: (c) => <Badge at={[935, 330]} kind="ok" frame={c.frame} from={c.at(54)} size={150} />},
	{id: '10', word: 55, cam: [{x: 1.85, y: 1.6, w: 6.0}, {x: 1.85, y: 1.6, w: 6.8}], marks: (c) => <><Glyph at={[540, 690]} ch="؟" frame={c.frame} from={c.at(56)} size={250} /><Badge at={[215, 610]} kind="no" frame={c.frame} from={c.at(59)} size={150} /></>},
	{id: '11', word: 60, cam: [{x: -3.75, y: 1.35, w: 2.7}, {x: -3.75, y: 1.4, w: 2.4}], marks: (c) => (
		<>
			<Tag at={[540, 345]} text="قلة احترام" frame={c.frame} from={c.at(61)} size={72} tone="white" />
			<Badge at={[790, 300]} kind="no" frame={c.frame} from={c.at(62)} size={150} />
			<Tag at={[540, 480]} text="استحيت" frame={c.frame} from={c.at(63)} size={84} />
		</>
	)},
	{id: '12', word: 67, cam: [{x: 3.7, y: 1.0, w: 3.5}, {x: 3.7, y: 1.1, w: 3.0}], marks: (c) => <Tag at={[540, 230]} text="العيادة الثانية" frame={c.frame} from={c.at(68)} size={76} />},
	{id: '13', word: 73, cam: [{x: -3.7, y: 1.3, w: 2.9}, {x: -3.7, y: 1.3, w: 2.6}], marks: (c) => <Tag at={[540, 205]} text="تذكير" frame={c.frame} from={c.at(75)} size={84} />},
	{id: '14', word: 77, cam: [{x: -14, y: 0.9, w: 5.6}, {x: -14, y: 0.9, w: 5.2}]},
	{id: '15', word: 80, cam: [{x: -3.7, y: 1.3, w: 2.9}, {x: -3.7, y: 1.3, w: 2.6}], marks: (c) => <><Tag at={[470, 205]} text="تذكيركم" frame={c.frame} from={c.at(81)} size={84} /><Badge at={[850, 1130]} kind="no" frame={c.frame} from={c.at(83)} size={150} /></>},
	{id: '16', word: 84, cam: [{x: -3.7, y: 1.3, w: 2.9}, {x: -3.7, y: 1.3, w: 2.6}], marks: (c) => <Tag at={[540, 205]} text="أرد عليه" frame={c.frame} from={c.at(86)} size={84} />},
	{id: '17', word: 91, cam: [{x: -3.7, y: 1.1, w: 3.5}, {x: -3.7, y: 1.1, w: 3.2}], marks: (c) => (
		<>
			<Tag at={[300, 560]} text="بروحه" frame={c.frame} from={c.at(93)} size={72} />
			<Badge at={[985, 905]} kind="ok" frame={c.frame} from={c.at(95)} size={150} />
		</>
	)},
	{id: '18', word: 96, cam: [{x: 0, y: 3.75, w: 3.5}, {x: -0.25, y: 3.6, w: 2.5}], marks: (c) => <Badge at={[800, 560]} kind="no" frame={c.frame} from={c.at(101)} size={150} />},
	{id: '19', word: 102, cam: [{x: 0, y: 1.9, w: 7.6}, {x: 0, y: 1.9, w: 9.2}], marks: (c) => <Glyph at={[905, 560]} ch="!" frame={c.frame} from={c.at(108)} size={230} />},
	{id: '20', word: 110, cut: 'plain', cam: [{x: 0, y: 1.9, w: 8.6}, {x: 0, y: 1.9, w: 8.0}], marks: (c) => c.frame < c.at(114) - 2 ? <Tag at={[270, 500]} text="صج" frame={c.frame} from={c.at(113)} size={92} /> : <><Tag at={[820, 640]} text="صج" frame={c.frame} from={c.at(117)} size={92} /><Badge at={[600, 330]} kind="ok" frame={c.frame} from={c.at(117)} size={150} /></>},
	{id: '21', word: 118, cam: [{x: 0.1, y: 2.5, w: 5.6}, {x: 0.3, y: 2.5, w: 5.0}], marks: (c) => (
		<>
			<Tag at={[225, 700]} text="التذكير" frame={c.frame} from={c.at(119)} size={62} />
			<Tag at={[335, 300]} text="موقع" frame={c.frame} from={c.at(122) + 4} size={72} />
		</>
	)},
	{id: '22', word: 128, cam: [{x: 0.3, y: 2.5, w: 5.4}, {x: 0.3, y: 2.5, w: 5.0}], marks: (c) => <>{(() => { const u = ramp(c.t, c.at(131) / 30, 0.35, out); return <Tag at={[540 - 308 * u, 205 + 220 * u]} text="خلال يوم" frame={c.frame} from={c.at(129)} size={70} />; })()}<Badge at={[985, 330]} kind="ok" frame={c.frame} from={c.at(132)} size={150} /></>},
	{id: '23', word: 133, cam: [{x: 0.2, y: 1.6, w: 4.2}, {x: 0.1, y: 1.6, w: 3.8}], marks: (c) => <Tag at={[330, 800]} text="يأجل" frame={c.frame} from={c.at(136)} size={76} />},
	{id: '24', word: 140, cut: 'plain', cam: [{x: -0.2, y: 1.05, w: 2.2}, {x: 0, y: 3.75, w: 3.2}], marks: (c) => { const p = c.px([-0.1, 5.25, -1.5]); return <Badge at={p} kind="ok" frame={c.frame} from={c.at(145) + 4} size={170} />; }},
	{id: '25', word: 146, cam: [{x: 0, y: 3.1, w: 5.4}, {x: 0, y: 3.1, w: 4.9}]},
	{id: '26', word: 152, cam: [{x: 0, y: 2.2, w: 5}, {x: 0, y: 2.2, w: 4.6}], marks: (c) => <Tag at={[540, 215]} text="موقع تجريبي" frame={c.frame} from={c.at(155)} size={84} />},
	{id: '27', word: 157, cut: 'plain', cam: [{x: -3.75, y: 1.0, w: 3.5}, {x: -3.75, y: 1.0, w: 3.15}], wide: [{x: -3.95, y: 1.05, w: 7.0}, {x: -3.95, y: 1.05, w: 6.5}], marks: (c) => <Tag at={c.land ? [1480, 250] : [800, 715]} text="صاحب عيادة" frame={c.frame} from={c.at(158)} size={58} />},
];

/** Story actions to be heard (style.md §11): [role, word, seconds after the word]. Labels, ✓ / ✗, ? / ! and flash
 *  cuts are found by the style itself. Each sits where the picture acts (a fall sounds where it lands). */
const ACTIONS: [string, number, number?][] = [
	['swoosh', 1], // 01 he walks in
	['files', 17, 0.17], // 03 the stack lands
	['tick', 23], ['tick', 23, 0.22], ['tick', 23, 0.44], // 04 the clock jumps ahead
	['buzz', 25], ['buzz', 25, 0.45], ['buzz', 25, 0.9], ['phone.down', 27, 0.3], // 05 it rings, face down
	['pop', 33], ['pop', 34], ['pop', 37], // 06 bubble, people, crossed clock
	['tick', 38], ['tick', 38, 0.25], ['tick', 38, 0.5], ['card', 41, 0.22], ['card', 42, 0.22], // 07 the hour goes, pay lands
	['page', 44], ['card', 48, 0.2], // 08 last week, his card
	['key', 51, 0.15], ['key', 51, 0.4], ['key', 52], ['key', 53], ['swoosh', 54], // 09 types, sends
	['chat', 57], // 10 their screen gets it
	['pop', 69], ['click', 71, 0.3], // 12 the call screen, closed
	['chat', 75], // 13 the reminder lands
	['rise', 78], ['rise', 78, 0.09], ['rise', 78, 0.18], ['chat', 79], // 14 all of you, same reminder
	['bell', 82], ['click', 83], // 15 the bell, the dead tap
	['click', 88], ['chat', 89], // 16 he answers
	['chat', 91], ['page', 94], // 17 the reply, the day moves
	['thud', 107, 0.55], ['thud', 104, 1.2], // 19 the sets hit the ground
	['swoosh', 114], ['chat', 116], // 20 the reminder that answers
	['rise', 122], ['pop', 126], ['pop', 126, 0.25], ['pop', 126, 0.5], // 21 the website, slots fill
	['beep', 128, 0.2], ['page', 130], ['rise', 131], ['shimmer', 132], // 22 pay, a day, it is live
	['swoosh', 136], ['card', 139], // 23 the message, the appointment moves
	['scribble', 143], ['wood', 143, 0.3], ['pop', 145, 0.2], // 24 hang up, cross out, the chair is used
	['click', 147], ['pop', 149], ['key', 150], ['key', 150, 0.09], ['key', 150, 0.18], ['key', 150, 0.27], ['chat', 151, 0.1], // 25
	['chat', 154], ['shimmer', 155], // 26 the details, the demo site
	['swoosh', 160], ['pop', 162, 0.4], // 27 the video goes to a friend
];
export const cues = (words: {t: number}[]): CueSpec[] => ACTIONS.map(([role, w, dt = 0]) => ({role, at: words[w].t + dt}));

