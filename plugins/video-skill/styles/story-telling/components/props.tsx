// Story props for the cutaway world (style.md §6): sliced buildings, a clinic, an office, pipes, coins,
// the machine, cards and boards. All code; text is drawn into canvas textures (tex.ts).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {font, rrect, text, toothPath, useCanvasTexture} from './tex';
import {Ball, Box, Limb, PAL, Solid, type V3} from './World';

export const C = {brand: '#17A398', brandDark: '#0E6F68', chair: '#3F86C6', chairDark: '#2B6296', steel: '#C4CBCE', paper: '#FBF8EF', ink: '#1F140B', gold: '#F4BE2E', wire: '#8B8F92', pipe: '#CFE4EC', pipeIn: '#7FB7CC', chat: '#35B765'};
const Z = -0.9; // front face of the sliced buildings: the pavement strip lies between it and the cut

/** A building with its front removed: one room per storey. x0–x1 is the inside; `floors` = [floor y, ceiling y][]. */
export const Dollhouse: React.FC<{x0: number; x1: number; floors: [number, number][]; outer?: string; inner?: string[]; depth?: number; children?: React.ReactNode}> = ({x0, x1, floors, outer = PAL.wall, inner = ['#DDE9E6', '#E9E3D2'], depth = 2.6, children}) => {
	const t = 0.16, w = x1 - x0, cx = (x0 + x1) / 2, top = floors[floors.length - 1][1], z = Z - depth / 2;
	return (
		<group>
			{floors.map(([a, b], i) => (
				<group key={i}>
					<Box d={[w + 0.05, b - a + 0.05, 0.12]} p={[cx, (a + b) / 2, Z - depth]} c={inner[i % inner.length]} round={0.01} line={0} e={0.34} />
					<Box d={[w + t, 0.1, depth]} p={[cx, a - 0.05, z]} c="#B9A27C" round={0.01} line={0} />
					<Box d={[w, 0.09, 0.05]} p={[cx, a + 0.05, Z - depth + 0.08]} c="#F4EFE2" round={0.01} line={1.4} />
					{i > 0 ? <Box d={[w + t * 2, a - floors[i - 1][1], depth + 0.05]} p={[cx, (a + floors[i - 1][1]) / 2, z + 0.02]} c={PAL.trim} round={0.02} /> : null}
				</group>
			))}
			{[-1, 1].map((s) => <Box key={s} d={[t, top + 0.02, depth]} p={[s < 0 ? x0 - t / 2 : x1 + t / 2, top / 2, z]} c={outer} round={0.02} />)}
			<Box d={[w + t * 2 + 0.24, 0.2, depth + 0.2]} p={[cx, top + 0.1, z]} c={PAL.trim} round={0.04} />
			{children}
		</group>
	);
};

/** Flat board carrying drawn text or UI. */
export const Board: React.FC<{p: V3; w: number; h: number; t?: number; c?: string; r?: V3; px?: number; k: string; draw: (x: CanvasRenderingContext2D, w: number, h: number) => void; round?: number; line?: number}> = ({p, w, h, t = 0.08, c = C.paper, r, px = 300, k, draw, round = 0.04, line}) => {
	const map = useCanvasTexture(Math.round(w * px), Math.round(h * px), draw, k);
	return (
		<group position={p} rotation={r ?? [0, 0, 0]}>
			<Box d={[w, h, t]} c={c} round={round} line={line} />
			<mesh position={[0, 0, t / 2 + 0.006]}>
				<planeGeometry args={[w * 0.97, h * 0.97]} />
				<meshBasicMaterial map={map} transparent />
			</mesh>
		</group>
	);
};

export const Sign: React.FC<{p: V3; label: string; w?: number; lit?: number; c?: string; tooth?: boolean}> = ({p, label, w = 2.5, lit = 1, c = C.brand, tooth = false}) => (
	<group position={p}>
		{[-1, 1].map((s) => <Box key={s} d={[0.08, 0.3, 0.08]} p={[s * w * 0.32, -0.42, 0]} c={C.steel} round={0.02} line={1.6} />)}
		<Board p={[0, 0, 0]} w={w} h={0.62} t={0.14} c={lit > 0.5 ? c : '#6E7C7B'} round={0.1} k={`sign-${label}-${lit > 0.5}-${tooth}`}
			draw={(x, W, H) => { if (tooth) { x.save(); x.translate(W * 0.83, H * 0.17); x.scale(H * 0.0066, H * 0.0066); x.fillStyle = '#FFFFFF'; x.fill(toothPath()); x.restore(); } text(x, label, tooth ? W * 0.45 : W / 2, H * 0.54, 800, H * 0.66, lit > 0.5 ? '#FFFFFF' : '#C9D2D0', 'center'); }} />
	</group>
);

export const WallClock: React.FC<{p: V3; h: number; r?: number}> = ({p, h, r = 0.24}) => {
	const g = useMemo(() => new THREE.CylinderGeometry(r, r, 0.07, 40).rotateX(Math.PI / 2), [r]);
	const hand = (a: number, l: number, w: number) => (
		<group rotation={[0, 0, -a]} position={[0, 0, 0.05]}><Box d={[w, l, 0.015]} p={[0, l / 2, 0]} c={C.ink} round={0.005} line={0} /></group>
	);
	return (
		<group position={p}>
			<Solid g={g} c="#FFFFFF" />
			{[0, 3, 6, 9].map((k) => <Box key={k} d={[0.02, 0.045, 0.01]} p={[Math.sin((k * Math.PI) / 6) * r * 0.8, Math.cos((k * Math.PI) / 6) * r * 0.8, 0.04]} r={[0, 0, (-k * Math.PI) / 6]} c={C.ink} round={0.003} line={0} />)}
			{hand((h / 12) * Math.PI * 2, r * 0.5, 0.032)}{hand((h % 1) * Math.PI * 2, r * 0.76, 0.02)}
		</group>
	);
};

/** Dental chair seen from the side, head end on the left; lamp and tray on their arms. `lamp` 0–1. */
export const DentalChair: React.FC<{p: V3; lamp?: number; s?: number; c?: string; cd?: string}> = ({p, lamp = 0, s = 1, c = C.chair, cd = C.chairDark}) => (
	<group position={p} scale={s}>
		<Box d={[0.8, 0.09, 0.5]} p={[0.05, 0.05, 0]} c={C.steel} round={0.04} />
		<Box d={[0.2, 0.36, 0.24]} p={[0.05, 0.25, 0]} c={C.steel} round={0.05} />
		<Box d={[0.78, 0.17, 0.52]} p={[0.12, 0.5, 0]} c={c} round={0.08} />
		<Box d={[0.62, 0.14, 0.46]} p={[0.72, 0.36, 0]} r={[0, 0, -0.5]} c={c} round={0.065} />
		<Box d={[0.2, 0.2, 0.4]} p={[1.0, 0.2, 0]} r={[0, 0, -0.5]} c={cd} round={0.05} />
		<Box d={[0.88, 0.17, 0.5]} p={[-0.5, 0.82, 0]} r={[0, 0, -0.85]} c={c} round={0.08} />
		<Box d={[0.3, 0.15, 0.32]} p={[-0.86, 1.24, 0]} r={[0, 0, -0.85]} c={cd} round={0.07} />
		<Box d={[0.46, 0.07, 0.09]} p={[0.05, 0.74, 0.27]} c={cd} round={0.03} />
		<Limb rad={0.03} len={1.5} p={[-0.3, 2.0, -0.45]} c={C.steel} line={1.8} />
		<Limb rad={0.026} len={0.6} p={[-0.3, 1.98, -0.4]} r={[0, 0, 1.25]} c={C.steel} line={1.8} />
		<group position={[0.32, 1.74, -0.25]} rotation={[0, 0, -0.5]}>
			<Box d={[0.36, 0.14, 0.26]} c="#F4F4EE" round={0.06} />
			<Box d={[0.28, 0.03, 0.2]} p={[0, -0.075, 0]} c={lamp > 0.3 ? '#FFF2B0' : '#B9C0C0'} round={0.012} line={1.2} />
			{lamp > 0 ? <pointLight position={[0, -0.35, 0.3]} intensity={1.3 * lamp} distance={2.4} decay={1.4} color="#FFF0C2" /> : null}
		</group>
		<Box d={[0.4, 0.04, 0.26]} p={[0.66, 0.92, -0.2]} c={C.steel} round={0.018} line={1.8} />
	</group>
);

/** Reception desk with a screen and the clinic phone; origin on the floor, front towards us. */
export const Reception: React.FC<{p: V3; w?: number; c?: string; ring?: number; bare?: boolean}> = ({p, w = 1.5, c = C.brand, ring = 0, bare = false}) => (
	<group position={p}>
		<Box d={[w, 0.86, 0.55]} p={[0, 0.43, 0]} c="#F3EEDF" round={0.05} />
		<Box d={[w + 0.1, 0.08, 0.65]} p={[0, 0.9, 0]} c={c} round={0.03} />
		<Box d={[w * 0.8, 0.07, 0.02]} p={[0, 0.5, 0.28]} c={c} round={0.01} line={0} />
		<group position={[w * 0.28, 0.94, 0.08]} rotation={[0, 0, Math.sin(ring * 50) * 0.08 * (ring > 0 ? 1 : 0)]}>
			<Box d={[0.28, 0.1, 0.2]} p={[0, 0.05, 0]} c="#46505A" round={0.03} line={1.8} />
			<Box d={[0.34, 0.07, 0.09]} p={[0, 0.14, 0]} c="#2E363E" round={0.03} line={1.8} />
		</group>
		{bare ? null : <><Box d={[0.46, 0.32, 0.04]} p={[-w * 0.22, 1.16, 0.02]} c="#39434C" round={0.025} line={1.8} /><Box d={[0.06, 0.12, 0.06]} p={[-w * 0.22, 0.98, 0]} c="#39434C" round={0.015} line={0} /></>}
	</group>
);

export const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
/** Week board, RTL: day 0 is the right column. `cards` are gray appointments [day, row]; children are live 3D cards. */
export const WeekBoard: React.FC<{p: V3; w?: number; h?: number; cards?: [number, number][]; mark?: number; children?: React.ReactNode; head?: string}> = ({p, w = 1.7, h = 1.1, cards = [], mark, children, head = C.brand}) => (
	<group position={p}>
		<Board p={[0, 0, 0]} w={w} h={h} t={0.06} k={`week-${w}-${h}-${cards.join()}-${mark}-${head}`} px={420}
			draw={(x, W, H) => {
				x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, W, H);
				x.fillStyle = head; x.fillRect(0, 0, W, H * 0.2);
				const cw = W / 5;
				let fs = H * 0.1;
				for (x.font = font(800, fs); DAYS.some((d) => x.measureText(d).width > cw * 0.84); x.font = font(800, fs)) fs -= 1;
				DAYS.forEach((d, i) => {
					const x0 = W - (i + 1) * cw;
					if (i === mark) { x.fillStyle = '#DDF3E6'; x.fillRect(x0, H * 0.2, cw, H * 0.8); }
					text(x, d, x0 + cw / 2, H * 0.11, 800, fs, '#FFFFFF', 'center');
					x.strokeStyle = '#C9CFCB'; x.lineWidth = 3; x.beginPath(); x.moveTo(x0, H * 0.2); x.lineTo(x0, H); x.stroke();
				});
				for (const [d, row] of cards) {
					rrect(x, W - (d + 1) * cw + cw * 0.12, H * (0.27 + row * 0.24), cw * 0.76, H * 0.18, 8);
					x.fillStyle = '#C6CEC9'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#8E9893'; x.stroke();
				}
			}} />
		{children}
	</group>
);
/** Centre of a board cell, relative to the board. */
export const cell = (day: number, row: number, w = 1.7, h = 1.1): V3 => [w / 2 - ((day + 0.5) * w) / 5, h / 2 - h * (0.36 + row * 0.24), 0.07];

/** Dashed outline left on the board where a card used to be. */
export const Slot: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => {
	const map = useCanvasTexture(300, 240, (x, W, H) => { rrect(x, 12, 12, W - 24, H - 24, 30); x.setLineDash([32, 20]); x.lineWidth = 12; x.strokeStyle = PAL.hero; x.stroke(); }, 'slot');
	return <mesh position={p} scale={s}><planeGeometry args={[0.3, 0.24]} /><meshBasicMaterial map={map} transparent /></mesh>;
};

/** This video as a card on its way to somebody: a play button. */
export const VideoCard: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => (
	<group scale={s} position={p} rotation={r ?? [0, 0, 0]}>
		<Board p={[0, 0, 0]} w={0.62} h={0.8} t={0.07} c={PAL.hero} round={0.07} px={300} k="video-card"
			draw={(x, W, H) => { x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(W / 2, H / 2, W * 0.3, 0, 7); x.fill(); x.lineWidth = 7; x.strokeStyle = C.ink; x.stroke(); x.fillStyle = C.ink; x.beginPath(); x.moveTo(W * 0.42, H * 0.39); x.lineTo(W * 0.42, H * 0.61); x.lineTo(W * 0.66, H * 0.5); x.fill(); }} />
	</group>
);

/** The patient's appointment card: red, with his face. */
export const FaceCard: React.FC<{p: V3; s?: number; off?: boolean; r?: V3}> = ({p, s = 1, off = false, r}) => (
	<group scale={s} position={p} rotation={r ?? [0, 0, 0]}>
		<Board p={[0, 0, 0]} w={0.3} h={0.24} t={0.04} c={off ? '#B8B6AE' : PAL.hero} round={0.04} px={500} k={`face-${off}`}
			draw={(x, W, H) => {
				x.fillStyle = off ? '#DEDCD4' : PAL.skin; x.beginPath(); x.arc(W / 2, H * 0.54, H * 0.3, 0, 7); x.fill(); x.lineWidth = 5; x.strokeStyle = C.ink; x.stroke();
				x.fillStyle = PAL.hair; x.beginPath(); x.arc(W / 2, H * 0.5, H * 0.31, Math.PI, 0); x.fill();
				x.fillStyle = C.ink; for (const d of [-1, 1]) { x.beginPath(); x.arc(W / 2 + d * H * 0.11, H * 0.6, H * 0.04, 0, 7); x.fill(); }
			}} />
	</group>
);

/** A message travelling in the world: a chat card with a word on it. */
export const Message: React.FC<{p: V3; label: string; c?: string; s?: number; r?: V3; w?: number}> = ({p, label, c = C.chat, s = 1, r, w = 0.62}) => (
	<group position={p} scale={s} rotation={r ?? [0, 0, 0]}>
		<Board p={[0, 0, 0]} w={w} h={0.32} t={0.07} c={c} round={0.09} px={420} k={`msg-${label}-${c}-${w}`} draw={(x, W, H) => text(x, label, W / 2, H * 0.54, 800, H * 0.6, '#FFFFFF', 'center')} />
		<Box d={[0.1, 0.1, 0.06]} p={[w * 0.3, -0.16, -0.01]} r={[0, 0, 0.78]} c={c} round={0.015} line={2} />
	</group>
);

/** A duct drawn on the cut: straight runs through `pts`, cut open so its contents show (they sit at z ≥ 0.12). */
export const Duct: React.FC<{pts: [number, number][]; rad?: number; c?: string; inside?: string; z?: number}> = ({pts, rad = 0.13, c = C.pipe, inside, z = 0.04}) => (
	<>
		{pts.slice(1).map((b, i) => {
			const a = pts[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]), rot: V3 = [0, 0, Math.atan2(b[0] - a[0], -(b[1] - a[1]))];
			return (
				<group key={i} position={[a[0], a[1], z]} rotation={rot} scale={[1, 1, 0.25]}>
					<Limb rad={rad} len={len} c={c} line={2.4} />
					{inside ? <Limb rad={rad * 0.62} len={len} p={[0, 0, rad * 0.9]} c={inside} line={0} /> : null}
				</group>
			);
		})}
	</>
);

export const Coin: React.FC<{p: V3; r?: number; turn?: number}> = ({p, r = 0.11, turn = 0}) => {
	const g = useMemo(() => new THREE.CylinderGeometry(r, r, 0.045, 28).rotateX(Math.PI / 2), [r]);
	const g2 = useMemo(() => new THREE.TorusGeometry(r * 0.62, r * 0.09, 8, 28), [r]);
	return (
		<group position={p} rotation={[0, turn, 0]}>
			<Solid g={g} c={C.gold} e={0.12} line={2} />
			<Solid g={g2} c="#C98A16" p={[0, 0, 0.022]} line={0} />
		</group>
	);
};

/** A pocket in the soil (drawn on the cut). */
export const Pocket: React.FC<{p: V3; w: number; h: number}> = ({p, w, h}) => {
	const g = useMemo(() => {
		const s = new THREE.Shape(), r = Math.min(w, h) * 0.42;
		s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
		s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
		return new THREE.ShapeGeometry(s, 16);
	}, [w, h]);
	return (
		<group position={p}>
			<mesh geometry={g} scale={[1 + 0.06 / w, 1 + 0.06 / h, 1]}><meshBasicMaterial color={PAL.ink} /></mesh>
			<mesh geometry={g} position={[0, 0, 0.004]}><meshBasicMaterial color="#5B3820" /></mesh>
		</group>
	);
};

/** Telescopic arm: a thick sleeve and a thin rod from `a` to the hand at `b`. */
const Telescope: React.FC<{a: V3; b: V3}> = ({a, b}) => {
	const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length();
	const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize());
	return (
		<group position={a} quaternion={q}>
			<Limb rad={0.062} len={len * 0.45} c={C.steel} />
			<Limb rad={0.042} len={len} c="#E6EAEA" />
			<Ball rad={0.09} p={[0, -len, 0]} c={C.brandDark} />
		</group>
	);
};

/** The reminder that answers: a small box with a face, two arms and a chat light. Origin on the floor. */
export const Machine: React.FC<{p: V3; rotY?: number; armL?: V3; armR?: V3; elL?: V3; elR?: V3; look?: [number, number]; s?: number; light?: number; hold?: React.ReactNode; c?: string; reach?: V3}> = ({p, rotY = 0, reach, armL = [0, 0, -0.5], armR = [0, 0, 0.5], elL = [0, 0, 0], elR = [0, 0, 0], look = [0, 0], s = 1, light = 1, hold, c = C.brand}) => {
	const mouth = useMemo(() => new THREE.TorusGeometry(0.075, 0.016, 8, 20, Math.PI), []);
	const arm = (sx: number, r: V3, e: V3, h?: React.ReactNode) => (
		<group position={[sx * 0.47, 0.72, 0.05]} rotation={r}>
			<Limb rad={0.055} len={0.32} c={C.steel} />
			<group position={[0, -0.34, 0]} rotation={e}>
				<Limb rad={0.05} len={0.28} c={C.steel} />
				<Ball rad={0.085} p={[0, -0.36, 0]} c={C.brandDark} />
				{h ? <group position={[0, -0.46, 0.1]}>{h}</group> : null}
			</group>
		</group>
	);
	return (
		<group position={p} rotation={[0, rotY, 0]} scale={s}>
			{[-0.26, 0.26].map((x) => <Ball key={x} rad={0.12} p={[x, 0.12, 0.12]} c="#39434C" />)}
			<Box d={[0.92, 0.92, 0.6]} p={[0, 0.66, 0]} c={c} round={0.17} />
			<Box d={[0.72, 0.48, 0.05]} p={[0, 0.78, 0.3]} c="#123B3A" round={0.02} line={2} />
			{[-1, 1].map((k) => (
				<group key={k}>
					<Ball rad={0.085} p={[k * 0.16, 0.83, 0.33]} s={[0.9, 1.15, 0.3]} c="#FFFFFF" line={0} />
					<Ball rad={0.042} p={[k * 0.16 + look[0] * 0.04, 0.83 + look[1] * 0.04, 0.36]} s={[1, 1.1, 0.3]} c={C.ink} line={0} />
				</group>
			))}
			<Solid g={mouth} c="#FFFFFF" p={[0, 0.68, 0.335]} r={[0, 0, Math.PI]} e={0.5} line={0} />
			<Box d={[0.26, 0.12, 0.04]} p={[0, 0.4, 0.31]} c={light > 0.5 ? '#6BE39A' : '#7C8A88'} round={0.05} line={1.6} />
			<Limb rad={0.022} len={0.2} p={[0, 1.34, 0]} c={C.steel} line={1.8} />
			<Ball rad={0.065} p={[0, 1.38, 0]} c={light > 0.5 ? '#6BE39A' : '#B9C0C0'} />
			{arm(-1, armL, elL)}{reach ? <Telescope a={[0.45, 0.72, 0.05]} b={reach} /> : arm(1, armR, elR, hold)}
		</group>
	);
};

/** The clinic's website, drawn for any phone-shaped screen. `filled` = how many of the 6 slots are booked; `on` false = not live yet. */
export const drawSite = (filled: number, title = 'عيادتك', on = true) => (x: CanvasRenderingContext2D, W: number, H: number) => {
	const m = W * 0.05;
	rrect(x, m, m, W - 2 * m, H - 2 * m, W * 0.07); x.fillStyle = '#FFFFFF'; x.fill(); x.save(); x.clip();
	x.fillStyle = C.brand; x.fillRect(0, 0, W, H * 0.17);
	text(x, title, W * 0.8, H * 0.105, 800, H * 0.07, '#FFFFFF');
	x.save(); x.translate(W * 0.83, H * 0.07); x.scale(W * 0.0011, W * 0.0011); x.fillStyle = '#fff'; x.fill(toothPath()); x.restore();
	x.fillStyle = '#DDF1EE'; x.fillRect(0, H * 0.17, W, H * 0.25);
	x.save(); x.translate(W * 0.32, H * 0.195); x.scale(W * 0.0036, W * 0.0036); x.fillStyle = '#FFFFFF'; x.strokeStyle = C.brandDark; x.lineWidth = 5; const t = toothPath(); x.fill(t); x.stroke(t); x.restore();
	text(x, 'احجز موعدك', W / 2, H * 0.475, 800, H * 0.05, C.ink, 'center');
	const T = ['٩:٠٠', '١٠:٠٠', '١١:٠٠', '٤:٠٠', '٥:٠٠', '٦:٠٠'];
	T.forEach((s, i) => {
		const X = W * (0.53 - (i % 2) * 0.42), Y = H * (0.525 + Math.floor(i / 2) * 0.13);
		rrect(x, X, Y, W * 0.36, H * 0.1, 12); x.fillStyle = i < filled ? C.chat : '#EEF2F1'; x.fill(); x.lineWidth = 3; x.strokeStyle = i < filled ? '#1F7F45' : '#B5C1BE'; x.stroke();
		text(x, s, X + W * 0.18, Y + H * 0.054, 800, H * 0.044, i < filled ? '#fff' : C.ink, 'center');
	});
	x.restore();
	if (!on) { const m = W * 0.05; rrect(x, m, m, W - 2 * m, H - 2 * m, W * 0.07); x.fillStyle = 'rgba(31,38,44,.86)'; x.fill(); }
};
/** The website as a standing board. */
export const SiteBoard: React.FC<{p: V3; filled?: number; w?: number; h?: number; title?: string; rotY?: number; on?: boolean}> = ({p, filled = 0, w = 1.35, h = 2.6, title = 'عيادتك', rotY = 0, on = true}) => (
	<group position={p} rotation={[0, rotY, 0]}>
		<Box d={[w * 0.7, 0.12, 0.6]} p={[0, 0.06, -0.05]} c={C.steel} round={0.04} />
		<Board p={[0, h / 2 + 0.1, 0]} w={w} h={h} t={0.14} c="#252C33" round={0.06} px={340} k={`site-${filled}-${title}-${on}`} draw={drawSite(filled, title, on)} />
	</group>
);

/** Desk for an office: laptop, papers. */
export const OfficeDesk: React.FC<{p: V3; files?: number}> = ({p, files = 3}) => (
	<group position={p}>
		<Box d={[1.5, 0.08, 0.7]} p={[0, 0.78, 0]} c={PAL.wood} round={0.03} />
		{[-0.66, 0.66].map((x) => <Box key={x} d={[0.08, 0.76, 0.6]} p={[x, 0.38, 0]} c={PAL.frame} round={0.02} />)}
		<Box d={[0.44, 0.03, 0.3]} p={[-0.15, 0.84, 0.05]} c="#59646C" round={0.012} line={1.8} />
		<Box d={[0.44, 0.3, 0.03]} p={[-0.15, 0.99, -0.1]} r={[-0.15, 0, 0]} c="#39434C" round={0.02} line={1.8} />
		{Array.from({length: files}, (_, i) => <Box key={i} d={[0.36, 0.085, 0.3]} p={[0.48 + (i % 2) * 0.03, 0.87 + i * 0.088, 0.02]} r={[0, (i % 3) * 0.12 - 0.1, 0]} c={['#E9D9A8', '#9FB7C4', '#D8A07A'][i % 3]} round={0.012} line={1.8} />)}
	</group>
);

/** Wooden stage brace behind a painted set (the plant of a "nothing here is real" reveal). */
export const Brace: React.FC<{p: V3; h?: number; w?: number; lean?: number}> = ({p, h = 2.4, w = 1.6, lean = 0.5}) => (
	<group position={p}>
		{[-1, 1].map((s) => <Box key={s} d={[0.11, h, 0.09]} p={[(s * w) / 2, h / 2, 0]} c="#C49A62" round={0.015} />)}
		{[0.12, 0.92].map((k) => <Box key={k} d={[w, 0.11, 0.07]} p={[0, h * k, 0.02]} c="#C49A62" round={0.015} />)}
		<Box d={[Math.hypot(w, h * 0.8), 0.1, 0.06]} p={[0, h * 0.52, 0.05]} r={[0, 0, Math.atan2(h * 0.8, w) * (lean > 0 ? 1 : -1)]} c="#B58850" round={0.015} />
	</group>
);

export const Puff: React.FC<{p: V3; k: number; s?: number}> = ({p, k, s = 1}) => (k <= 0 || k >= 1 ? null : (
	<group position={p} scale={s * (0.45 + 0.75 * Math.sqrt(k))}>
		{([[0, 0.15, 0.34], [0.4, 0.08, 0.26], [-0.42, 0.06, 0.28], [0.2, 0.38, 0.2], [-0.2, 0.42, 0.22]] as V3[]).map(([x, y, r], i) => <Ball key={i} rad={r * (1 - k * 0.45)} p={[x * (1 + k * 0.5), y * (1 + k * 0.6), 0]} c="#F3EAD6" line={2.2} />)}
	</group>
));
