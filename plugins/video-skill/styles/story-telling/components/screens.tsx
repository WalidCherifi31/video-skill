// Things people hold or look at in the close shots (style.md §6): phones with a chat, a day tile that flips,
// pay envelopes, a comment box. All drawn in code; every drawn text is fitted to its box.
import React from 'react';
import {Board, C} from './props';
import {font, rrect, text, toothPath} from './tex';
import * as THREE from 'three';
import {Ball, Bone, Box, PAL, Person, type PersonProps, Solid, type V3} from './World';

type Ctx2 = CanvasRenderingContext2D;
/** Text that shrinks to fit `max`. */
export const fit = (x: Ctx2, s: string, X: number, Y: number, max: number, px: number, color: string, align: CanvasTextAlign = 'right') => {
	let f = px;
	for (x.font = font(800, f), x.direction = 'rtl'; x.measureText(s).width > max && f > 8; x.font = font(800, f)) f -= 1;
	text(x, s, X, Y, 800, f, color, align);
};

export type Bubble = {text: string; sub?: string; me?: boolean; auto?: boolean};
export type Chat = {title: string; head?: string; bubbles: Bubble[]; reply?: 'off' | 'on' | 'none'};
/** A chat: header with the clinic's name, bubbles from the top, a reply box at the bottom. */
export const drawChat = ({title, head = '#1E8E6B', bubbles, reply = 'on'}: Chat) => (x: Ctx2, W: number, H: number) => {
	const m = W * 0.045;
	rrect(x, m, m, W - 2 * m, H - 2 * m, W * 0.09); x.save(); x.clip();
	x.fillStyle = '#EFE7DA'; x.fillRect(0, 0, W, H);
	x.fillStyle = head; x.fillRect(0, 0, W, W * 0.28);
	x.beginPath(); x.arc(W * 0.83, W * 0.165, W * 0.075, 0, 7); x.fillStyle = '#FFFFFF'; x.fill();
	x.save(); x.translate(W * 0.783, W * 0.115); x.scale(W * 0.00095, W * 0.00095); x.fillStyle = head; x.fill(toothPath()); x.restore();
	fit(x, title, W * 0.72, W * 0.17, W * 0.58, W * 0.105, '#FFFFFF');
	let y = W * 0.35;
	for (const b of bubbles) {
		const h = b.sub ? W * 0.33 : W * 0.21, w = W * 0.7, X = b.me ? W * 0.08 : W - W * 0.08 - w;
		rrect(x, X, y, w, h, W * 0.06); x.fillStyle = b.me ? '#CFF3C4' : '#FFFFFF'; x.fill(); x.lineWidth = W * 0.011; x.strokeStyle = C.ink; x.stroke();
		fit(x, b.text, X + w / 2, y + (b.sub ? h * 0.33 : h * 0.54), w * 0.86, W * 0.12, C.ink, 'center');
		if (b.sub) fit(x, b.sub, X + w / 2, y + h * 0.74, w * 0.86, W * 0.095, '#1E8E6B', 'center');
		y += h + W * 0.06;
	}
	if (reply !== 'none') {
		rrect(x, W * 0.1, H - W * 0.3, W * 0.8, W * 0.17, W * 0.085); x.fillStyle = reply === 'on' ? '#FFFFFF' : '#CFC9BD'; x.fill(); x.lineWidth = W * 0.011; x.strokeStyle = reply === 'on' ? '#1E8E6B' : '#A79F90'; x.stroke();
		x.beginPath(); x.arc(W * 0.195, H - W * 0.215, W * 0.06, 0, 7); x.fillStyle = reply === 'on' ? '#1E8E6B' : '#A79F90'; x.fill();
	}
	x.restore();
};

/** A phone facing us. 1 wide × 2 high at scale 1; origin at its centre. */
export const Phone: React.FC<{p: V3; s?: number; r?: V3; k: string; draw: (x: Ctx2, W: number, H: number) => void; px?: number}> = ({p, s = 1, r, k, draw, px = 520}) => (
	<group position={p} scale={s} rotation={r ?? [0, 0, 0]}>
		<Board p={[0, 0, 0]} w={1} h={2} t={0.1} c="#20262C" round={0.05} px={px} k={`phone-${k}`} draw={draw} line={4} />
	</group>
);
/** Back of a phone, for one held towards its owner. */
export const PhoneBack: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => (
	<group position={p} scale={s} rotation={r ?? [0, 0, 0]}>
		<Box d={[1, 2, 0.14]} c="#2F3942" round={0.06} line={3} />
		<Box d={[0.3, 0.3, 0.05]} p={[-0.22, 0.7, 0.08]} c="#59646C" round={0.02} line={2} />
	</group>
);

/** A calendar day that flips from one day to another. `k` 0 → 1. */
export const DayTile: React.FC<{p: V3; s?: number; from: string; to: string; k: number}> = ({p, s = 1, from, to, k}) => {
	const done = k >= 0.5, name = done ? to : from;
	return (
		<group position={p} scale={[s, s * Math.max(0.04, Math.abs(Math.cos(k * Math.PI))), s]}>
			<Board p={[0, 0, 0]} w={1} h={0.62} t={0.08} c={done ? C.chat : '#B9BDB8'} round={0.06} px={460} k={`day-${name}-${done}`}
				draw={(x, W, H) => {
					rrect(x, W * 0.05, H * 0.3, W * 0.9, H * 0.62, W * 0.04); x.fillStyle = '#FFFFFF'; x.fill();
					for (const d of [0.28, 0.72]) { x.beginPath(); x.arc(W * d, H * 0.16, H * 0.055, 0, 7); x.fillStyle = '#FFFFFF'; x.fill(); }
					fit(x, name, W / 2, H * 0.63, W * 0.8, H * 0.42, done ? '#17703F' : '#5F6663', 'center');
				}} />
		</group>
	);
};

/** Pay envelope with banknotes showing. */
export const Envelope: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => (
	<group position={p} scale={s} rotation={r ?? [0, 0, 0]}>
		{[-0.06, 0.07].map((d, i) => <Box key={i} d={[0.4, 0.26, 0.015]} p={[d, 0.13 + i * 0.03, -0.015 + i * -0.01]} r={[0, 0, -d * 0.8]} c={i ? '#7FC08A' : '#5FA870'} round={0.006} line={2} />)}
		<Board p={[0, 0, 0.01]} w={0.56} h={0.36} t={0.04} c="#F3E3BE" round={0.02} px={420} k="envelope"
			draw={(x, W, H) => {
				x.lineWidth = 7; x.strokeStyle = '#B99A5C'; x.lineJoin = 'round';
				x.beginPath(); x.moveTo(0, H); x.lineTo(W * 0.42, H * 0.5); x.moveTo(W, H); x.lineTo(W * 0.58, H * 0.5); x.stroke();
				x.beginPath(); x.moveTo(0, 0); x.lineTo(W / 2, H * 0.62); x.lineTo(W, 0); x.closePath(); x.fillStyle = '#EBD5A4'; x.fill(); x.stroke();
				x.beginPath(); x.arc(W / 2, H * 0.56, H * 0.13, 0, 7); x.fillStyle = PAL.hero; x.fill(); x.lineWidth = 5; x.strokeStyle = C.ink; x.stroke();
			}} />
	</group>
);

/** Comment box: avatar, the typed word, a send button that lights when sent. 2.2 × 0.62. */
export const CommentBox: React.FC<{p: V3; s?: number; typed: string; sent?: boolean}> = ({p, s = 1, typed, sent = false}) => (
	<group position={p} scale={s}>
		<Board p={[0, 0, 0]} w={2.2} h={0.62} t={0.08} c="#FFFFFF" round={0.06} px={460} k={`comment-${typed}-${sent}`} line={4}
			draw={(x, W, H) => {
				x.beginPath(); x.arc(W - H * 0.5, H * 0.5, H * 0.3, 0, 7); x.fillStyle = '#B9D7DE'; x.fill(); x.lineWidth = 7; x.strokeStyle = C.ink; x.stroke();
				x.fillStyle = '#4E7C88'; x.beginPath(); x.arc(W - H * 0.5, H * 0.42, H * 0.1, 0, 7); x.fill(); x.beginPath(); x.arc(W - H * 0.5, H * 0.72, H * 0.17, Math.PI, 0); x.fill();
				rrect(x, H * 0.2, H * 0.18, W - H * 1.15, H * 0.64, H * 0.32); x.fillStyle = '#F0EFEA'; x.fill();
				if (typed) fit(x, typed, W - H * 1.3, H * 0.52, W * 0.5, H * 0.5, C.ink);
				x.beginPath(); x.arc(H * 0.52, H * 0.5, H * 0.24, 0, 7); x.fillStyle = sent ? C.chat : '#C4C6C2'; x.fill();
				x.strokeStyle = '#FFFFFF'; x.lineWidth = H * 0.06; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath();
				x.moveTo(H * 0.52, H * 0.62); x.lineTo(H * 0.52, H * 0.38); x.moveTo(H * 0.42, H * 0.48); x.lineTo(H * 0.52, H * 0.38); x.lineTo(H * 0.62, H * 0.48); x.stroke();
			}} />
	</group>
);

/** A chat bubble that lands on a `Phone` (same units: the phone is 1 × 2). `y` = its centre, `k` = pop 0 → 1. */
export const BubbleCard: React.FC<{text: string; sub?: string; me?: boolean; y: number; k: number}> = ({text: s, sub, me = false, y, k}) => {
	const h = sub ? 0.34 : 0.22;
	return k <= 0 ? null : (
		<group position={[me ? -0.07 : 0.07, y, 0.085]} scale={Math.max(0.02, k)}>
			<Board p={[0, 0, 0]} w={0.74} h={h} t={0.05} c={me ? '#CFF3C4' : '#FFFFFF'} round={0.025} px={560} k={`bub-${s}-${sub}-${me}`} line={3}
				draw={(x, W, H) => { fit(x, s, W / 2, H * (sub ? 0.32 : 0.54), W * 0.88, W * 0.16, C.ink, 'center'); if (sub) fit(x, sub, W / 2, H * 0.74, W * 0.88, W * 0.125, '#1E8E6B', 'center'); }} />
		</group>
	);
};

/** The hand that holds a `Phone` from behind (phone units). */
export const Grip: React.FC<{sleeve?: string}> = ({sleeve = PAL.hero}) => (
	<>
		<Bone a={[0.5, -2.7, -0.45]} b={[0.34, -1.45, -0.3]} rad={0.27} c={sleeve} line={3} />
		<Bone a={[0.36, -1.5, -0.3]} b={[0.28, -0.75, -0.25]} rad={0.19} c={PAL.skin} line={3} />
		<Bone a={[0.6, -0.95, -0.1]} b={[0.5, -0.5, 0.12]} rad={0.085} c={PAL.skin} line={3} />
		{[-0.86, -0.64, -0.42].map((y) => <Bone key={y} a={[-0.6, y, -0.1]} b={[-0.46, y + 0.03, 0.11]} rad={0.07} c={PAL.skin} line={3} />)}
	</>
);
/** A finger that taps a point of a `Phone`: `k` 0 = away, 1 = touching. */
export const Tap: React.FC<{at: [number, number]; k: number; sleeve?: string}> = ({at, k, sleeve = PAL.hero}) => {
	const o = 1 - k, t: V3 = [at[0] + 0.5 * o, at[1] - 0.55 * o, 0.16 + 0.25 * o];
	return (
		<>
			<Bone a={[t[0] + 0.12, t[1] - 0.3, t[2] + 0.1]} b={t} rad={0.07} c={PAL.skin} line={3} />
			<Ball rad={0.17} p={[t[0] + 0.2, t[1] - 0.43, t[2] + 0.14]} c={PAL.skin} line={3} />
			<Bone a={[t[0] + 0.75, t[1] - 1.5, t[2] + 0.1]} b={[t[0] + 0.28, t[1] - 0.58, t[2] + 0.12]} rad={0.15} c={sleeve} line={3} />
		</>
	);
};

/** Incoming call: the caller's name, a green and a red button. */
export const drawCall = (name: string, live = true) => (x: Ctx2, W: number, H: number) => {
	const m = W * 0.045;
	rrect(x, m, m, W - 2 * m, H - 2 * m, W * 0.09); x.save(); x.clip();
	x.fillStyle = live ? '#17564F' : '#5C6664'; x.fillRect(0, 0, W, H);
	x.beginPath(); x.arc(W / 2, H * 0.3, W * 0.21, 0, 7); x.fillStyle = '#FFFFFF'; x.fill();
	x.save(); x.translate(W * 0.37, H * 0.3 - W * 0.135); x.scale(W * 0.0026, W * 0.0026); x.fillStyle = live ? C.brand : '#8B9492'; x.fill(toothPath()); x.restore();
	fit(x, name, W / 2, H * 0.49, W * 0.8, W * 0.17, '#FFFFFF', 'center');
	for (const [X, c] of [[0.27, '#D8392E'], [0.73, '#3DBD58']] as [number, string][]) {
		x.beginPath(); x.arc(W * X, H * 0.79, W * 0.125, 0, 7); x.fillStyle = live ? c : '#8B9492'; x.fill(); x.lineWidth = W * 0.015; x.strokeStyle = '#FFFFFF'; x.stroke();
		x.save(); x.translate(W * X, H * 0.79); x.rotate(X < 0.5 ? 2.36 : 0); x.lineWidth = W * 0.045; x.lineCap = 'round'; x.beginPath(); x.arc(W * 0.03, -W * 0.03, W * 0.075, 1.9, 4.4 - 0.9); x.stroke(); x.restore();
	}
	x.restore();
};

/** A bell; `ring` = swing in radians. */
export const Bell: React.FC<{p: V3; s?: number; ring?: number}> = ({p, s = 1, ring = 0}) => {
	const g = React.useMemo(() => new THREE.LatheGeometry([[0, 0.5], [0.12, 0.48], [0.22, 0.38], [0.26, 0.2], [0.29, 0], [0.38, -0.14], [0.36, -0.18], [0, -0.18]].reverse().map(([a, b]) => new THREE.Vector2(a, b)), 32), []);
	return (
		<group position={p} scale={s} rotation={[0, 0, ring]}>
			<Ball rad={0.1} p={[-ring * 0.5, -0.22, 0]} c="#C98A16" line={3} />
			<Solid g={g} c={C.gold} e={0.1} line={3} />
			<Ball rad={0.07} p={[0, 0.54, 0]} c="#C98A16" line={3} />
		</group>
	);
};

const PAPERS = ['#E9D9A8', '#9FB7C4', '#D8A07A', '#A9C79A'];
/** A stack of files, `n` high, 0.1 each; origin at its foot. */
export const FileStack: React.FC<{p: V3; n: number; w?: number}> = ({p, n, w = 0.86}) => (
	<group position={p}>
		{Array.from({length: n}, (_, i) => (
			<group key={i} position={[((i * 37) % 5 - 2) * 0.016, 0.05 + i * 0.1, 0]} rotation={[0, ((i * 53) % 7 - 3) * 0.035, 0]}>
				<Box d={[w, 0.1, 0.5]} c={PAPERS[i % 4]} round={0.02} line={3} />
				<Box d={[w * 0.95, 0.055, 0.5]} p={[0.03, 0, 0.012]} c="#FFFDF6" round={0.008} line={0} />
			</group>
		))}
	</group>
);

/** Card reader: the screen turns green with a ✓ when paid. Origin at its centre, 0.7 × 1. */
export const Reader: React.FC<{p: V3; s?: number; paid: boolean}> = ({p, s = 1, paid}) => (
	<group position={p} scale={s}>
		<Board p={[0, 0, 0]} w={0.7} h={1.05} t={0.16} c="#39434C" round={0.07} px={420} k={`reader-${paid}`} line={4}
			draw={(x, W, H) => {
				rrect(x, W * 0.1, H * 0.07, W * 0.8, H * 0.36, W * 0.05); x.fillStyle = paid ? C.chat : '#CFE4E0'; x.fill();
				x.lineWidth = W * 0.06; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = paid ? '#FFFFFF' : '#7E9A95'; x.beginPath();
				if (paid) { x.moveTo(W * 0.35, H * 0.25); x.lineTo(W * 0.46, H * 0.33); x.lineTo(W * 0.67, H * 0.16); x.stroke(); } else for (const r of [0.07, 0.14, 0.21]) { x.beginPath(); x.lineWidth = W * 0.03; x.arc(W * 0.4, H * 0.25, W * r, -0.8, 0.8); x.stroke(); }
				for (let i = 0; i < 9; i++) { rrect(x, W * (0.14 + (i % 3) * 0.26), H * (0.5 + Math.floor(i / 3) * 0.15), W * 0.2, H * 0.1, W * 0.03); x.fillStyle = i === 8 ? C.chat : '#E8ECEC'; x.fill(); }
			}} />
	</group>
);
export const BankCard: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => (
	<group position={p} scale={s} rotation={r ?? [0, 0, 0]}>
		<Board p={[0, 0, 0]} w={0.86} h={0.54} t={0.035} c="#3E7FE0" round={0.015} px={420} k="bank-card" line={4}
			draw={(x, W, H) => { x.fillStyle = '#24539E'; x.fillRect(0, H * 0.16, W, H * 0.18); rrect(x, W * 0.1, H * 0.48, W * 0.17, H * 0.22, 10); x.fillStyle = '#F4D27A'; x.fill(); x.fillStyle = '#FFFFFF'; for (let i = 0; i < 4; i++) x.fillRect(W * (0.1 + i * 0.21), H * 0.8, W * 0.16, H * 0.05); }} />
	</group>
);

/** The small clinic front used when the script says "all of you": a box, a door, a window, a sign with a tooth. */
export const MiniClinic: React.FC<{p: V3; k: number; wall?: string; sign?: string}> = ({p, k, wall = PAL.wall, sign = C.brand}) => (k <= 0 ? null : (
	<group position={p} scale={[1, Math.max(0.02, k), 1]}>
		<Box d={[1.42, 1.9, 1]} p={[0, 0.95, 0]} c={wall} round={0.02} />
		<Box d={[1.56, 0.13, 1.14]} p={[0, 1.96, 0]} c={PAL.trim} round={0.03} />
		<Box d={[0.46, 1, 0.06]} p={[0.36, 0.5, 0.51]} c={PAL.wood} round={0.02} />
		<Box d={[0.56, 0.52, 0.06]} p={[-0.32, 0.78, 0.51]} c={PAL.glass} round={0.02} />
		<Board p={[0, 1.5, 0.54]} w={1.1} h={0.42} t={0.08} c={sign} round={0.05} px={300} k={`mini-${sign}`} draw={(x, W, H) => { x.save(); x.translate(W / 2 - H * 0.37, H * 0.13); x.scale(H * 0.0074, H * 0.0074); x.fillStyle = '#FFFFFF'; x.fill(toothPath()); x.restore(); }} />
	</group>
));

/** A patient lying in a `DentalChair` placed at the same point with the same scale. */
export const InChair: React.FC<{p: V3; s?: number; look: PersonProps['look']; drop?: number}> = ({p, s = 1, look, drop = 0}) => {
	const pants = look.pants ?? PAL.jeans, skin = look.skin ?? PAL.skin;
	return (
		<group position={[p[0], p[1] + drop, p[2]]} scale={s}>
			<Bone a={[-0.05, 0.76, 0.02]} b={[-0.5, 1.2, 0.02]} rad={0.2} c={look.top} />
			<Bone a={[0, 0.72, 0.1]} b={[0.5, 0.74, 0.1]} rad={0.1} c={pants} />
			<Bone a={[0.5, 0.74, 0.1]} b={[0.98, 0.45, 0.1]} rad={0.09} c={pants} />
			<Box d={[0.14, 0.26, 0.16]} p={[1.08, 0.46, 0.1]} r={[0, 0, -0.5]} c={PAL.shoe} round={0.05} />
			<Bone a={[-0.42, 1.14, 0.24]} b={[-0.16, 0.92, 0.3]} rad={0.07} c={look.top} /><Bone a={[-0.16, 0.92, 0.3]} b={[0.1, 0.86, 0.26]} rad={0.055} c={skin} /><Ball rad={0.065} p={[0.12, 0.86, 0.26]} c={skin} />
			<group position={[-0.72, 1.48, 0.04]} rotation={[0, 0, 0.5]}><group position={[0, -1.6, 0]}><Person look={look} headOnly headY={0.85} mood="smile" /></group></group>
		</group>
	);
};
