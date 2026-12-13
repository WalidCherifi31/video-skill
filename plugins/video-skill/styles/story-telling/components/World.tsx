// Cutaway cartoon kit (style.md §6): smooth, softly lit forms with a thin ink outline, and the ground
// sliced open at z = 0 (the cut plane). Units: 1 ≈ 1 m; people ≈ 1.75 tall; ground level y = 0.
// Above ground lives at z < 0 (behind the cut), rooms are boxes opened towards the camera.
import React, {useMemo} from 'react';
import {random, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type V3 = [number, number, number];

export const PAL = {
	ink: '#2B1C10',
	skyTop: '#B4C8D6', skyLow: '#DDE6EA',
	soil: '#96633A', soilDark: '#7C4F2C', pebble: '#B9AE98', root: '#6A4020',
	concrete: '#A6A189', concreteIn: '#B4AD97', floor: '#8492A0',
	grass: '#79B04A', wall: '#EBDCB9', trim: '#CDB98E', wood: '#93582C', glass: '#86BBCB', frame: '#7A4A26',
	bush: '#4E9E3A', pot: '#C0623A', metal: '#C9C7BC',
	skin: '#F0B27E', hair: '#2A1B12', hero: '#E4574C', jeans: '#2F6F8C', shoe: '#4A2F20', crate: '#C98F4E',
};

/** Ink outline: the mesh's hull pushed out by a constant number of pixels, back faces only. */
const outlineMaterial = (w: number, h: number, px: number) =>
	new THREE.ShaderMaterial({
		side: THREE.BackSide,
		uniforms: {res: {value: new THREE.Vector2(w, h)}, px: {value: px}, ink: {value: new THREE.Color(PAL.ink)}},
		vertexShader: `uniform vec2 res; uniform float px;
			void main(){ vec4 c = projectionMatrix * modelViewMatrix * vec4(position,1.0);
			vec2 n = (projectionMatrix * vec4(normalMatrix * normal, 0.0)).xy; n *= res; float l = length(n);
			if (l > 1e-5) c.xy += (n / l) * px * 2.0 / res * c.w; gl_Position = c; }`,
		fragmentShader: `uniform vec3 ink; void main(){ gl_FragColor = vec4(ink,1.0);
			#include <colorspace_fragment>
			}`,
	});

/** Hull with averaged normals, so hard-edged boxes keep a closed outline at their corners. */
const hullOf = (g: THREE.BufferGeometry) => {
	const c = g.clone();
	for (const k of Object.keys(c.attributes)) if (k !== 'position') c.deleteAttribute(k);
	const m = mergeVertices(c, 1e-3);
	m.computeVertexNormals();
	return m;
};

type MProps = {g: THREE.BufferGeometry; c: string; p?: V3; r?: V3; s?: V3; line?: number; map?: THREE.Texture; e?: number};
/** One solid with its outline. `line` = outline width in px at 1080 wide (0 = none). */
export const Solid: React.FC<MProps> = ({g, c, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], line = 2.6, map, e = 0}) => {
	const {width, height} = useVideoConfig();
	const hull = useMemo(() => hullOf(g), [g]);
	const ink = useMemo(() => outlineMaterial(width, height, line), [width, height, line]);
	return (
		<group position={p} rotation={r} scale={s}>
			<mesh geometry={g} castShadow receiveShadow>
				<meshLambertMaterial color={c} map={map ?? null} emissive={c} emissiveIntensity={e} />
			</mesh>
			{line > 0 ? <mesh geometry={hull} material={ink} /> : null}
		</group>
	);
};

type Pos = {p?: V3; r?: V3; s?: V3; c: string; line?: number; e?: number};
export const Box: React.FC<Pos & {d: V3; round?: number}> = ({d, round = 0.04, ...o}) => {
	const g = useMemo(() => new RoundedBoxGeometry(d[0], d[1], d[2], 3, Math.min(round, ...d.map((x) => x / 2.01))), [d[0], d[1], d[2], round]);
	return <Solid g={g} {...o} />;
};
export const Ball: React.FC<Pos & {rad: number}> = ({rad, ...o}) => {
	const g = useMemo(() => new THREE.SphereGeometry(rad, 32, 24), [rad]);
	return <Solid g={g} {...o} />;
};
/** Capsule hanging down from its top joint (limbs, pipes). */
export const Limb: React.FC<Pos & {rad: number; len: number}> = ({rad, len, ...o}) => {
	const g = useMemo(() => new THREE.CapsuleGeometry(rad, len, 8, 20).translate(0, -len / 2, 0), [rad, len]);
	return <Solid g={g} {...o} />;
};

// ---- procedural textures (drawn in code; no images) ----
const canvasTex = (w: number, h: number, draw: (x: CanvasRenderingContext2D) => void, units: [number, number]) => {
	const c = document.createElement('canvas');
	c.width = w; c.height = h;
	draw(c.getContext('2d')!);
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.wrapS = t.wrapT = THREE.RepeatWrapping;
	t.repeat.set(1 / units[0], 1 / units[1]);
	t.anisotropy = 8;
	return t;
};
const R = (k: string, i: number) => random(`st-${k}-${i}`);

export const soilTexture = () =>
	canvasTex(2048, 2048, (x) => {
		x.fillStyle = PAL.soil; x.fillRect(0, 0, 2048, 2048);
		for (let i = 0; i < 900; i++) {
			x.globalAlpha = 0.05 + 0.09 * R('ba', i); x.fillStyle = R('bc', i) > 0.5 ? PAL.soilDark : '#B27A48';
			x.beginPath(); x.ellipse(R('bx', i) * 2048, R('by', i) * 2048, 6 + R('br', i) * 34, 4 + R('bs', i) * 18, R('bt', i) * 3, 0, 7); x.fill();
		}
		x.globalAlpha = 1; x.lineCap = 'round';
		for (let i = 0; i < 26; i++) {
			let px = 60 + R('rx', i) * 1900, py = 80 + R('ry', i) * 1800;
			x.strokeStyle = PAL.root; x.lineWidth = 4; x.beginPath(); x.moveTo(px, py);
			for (let k = 0; k < 4; k++) { px += (R('rd' + k, i) - 0.5) * 34; py += 16 + R('re' + k, i) * 22; x.lineTo(px, py); }
			x.stroke();
		}
		for (let i = 0; i < 170; i++) {
			x.save(); x.translate(20 + R('px', i) * 2008, 20 + R('py', i) * 2008); x.rotate(R('pt', i) * 3.1);
			const a = 6 + R('pa', i) * 12; x.beginPath(); x.ellipse(0, 0, a, a * 0.62, 0, 0, 7);
			x.fillStyle = R('pc', i) > 0.4 ? PAL.pebble : '#9C8F78'; x.fill(); x.lineWidth = 3; x.strokeStyle = PAL.ink; x.stroke(); x.restore();
		}
	}, [12, 12]);

export const concreteTexture = (base: string) =>
	canvasTex(1024, 1024, (x) => {
		x.fillStyle = base; x.fillRect(0, 0, 1024, 1024);
		x.strokeStyle = 'rgba(60,52,38,.28)'; x.lineWidth = 3;
		for (let y = 128; y < 1024; y += 256) { x.beginPath(); x.moveTo(0, y); x.lineTo(1024, y); x.stroke(); }
		for (let i = 0; i < 46; i++) {
			x.globalAlpha = 0.4 + 0.3 * R('ca', i); x.fillStyle = '#6E6855';
			x.beginPath(); x.arc(R('cx', i) * 1024, R('cy', i) * 1024, 3 + R('cr', i) * 6, 0, 7); x.fill();
		}
	}, [5, 5]);

const rect = (x0: number, y0: number, x1: number, y1: number, path = new THREE.Shape()) => {
	path.moveTo(x0, y0); path.lineTo(x1, y0); path.lineTo(x1, y1); path.lineTo(x0, y1); path.closePath();
	return path;
};

/** x0, y0 (bottom) – x1, y1 (top) of the hollow room on the cut plane; `wall` = cut thickness. */
export type Room = {x0: number; y0: number; x1: number; y1: number; depth: number; wall: number};

/** The sliced ground: a drawn soil face at z = 0 and the grass behind it. */
export const Ground: React.FC<{rooms?: Room[]; half?: number; deep?: number}> = ({rooms = [], half = 24, deep = 16}) => {
	const map = useMemo(soilTexture, []);
	const key = rooms.map((m) => [m.x0, m.y0, m.x1, m.y1, m.wall].join()).join('|');
	const g = useMemo(() => {
		const s = rect(-half, -deep, half, 0);
		for (const room of rooms) s.holes.push(rect(room.x0 - room.wall + 0.01, room.y0 - room.wall + 0.01, room.x1 + room.wall - 0.01, room.y1 + room.wall - 0.01, new THREE.Path() as THREE.Shape));
		return new THREE.ShapeGeometry(s);
	}, [key, half, deep]);
	return (
		<>
			<mesh geometry={g}><meshBasicMaterial map={map} /></mesh>
			<Box d={[half * 2, 0.1, 26]} p={[0, -0.075, -13.02]} c={PAL.grass} round={0.01} />
		</>
	);
};

/** A room cut open towards the camera: concrete section, inner walls, floor, a ceiling lamp. */
export const CutRoom: React.FC<{room: Room; children?: React.ReactNode}> = ({room, children}) => {
	const {x0, y0, x1, y1, depth, wall} = room;
	const cut = useMemo(() => concreteTexture(PAL.concrete), []);
	const inner = useMemo(() => concreteTexture(PAL.concreteIn), []);
	const face = useMemo(() => {
		const s = rect(x0 - wall, y0 - wall, x1 + wall, y1 + wall);
		s.holes.push(rect(x0, y0, x1, y1, new THREE.Path() as THREE.Shape));
		return new THREE.ShapeGeometry(s);
	}, [x0, y0, x1, y1, wall]);
	const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
	const side = (p: V3, r: V3, a: number, b: number, c: string, map?: THREE.Texture) => (
		<mesh position={p} rotation={r} receiveShadow>
			<planeGeometry args={[a, b]} />
			<meshLambertMaterial color={map ? '#ffffff' : c} map={map ?? null} emissive={c} emissiveIntensity={0.12} />
		</mesh>
	);
	const back = useMemo(() => { const t = inner.clone(); t.repeat.set(w / 5, h / 5); return t; }, [inner, w, h]);
	return (
		<>
			<mesh geometry={face} position={[0, 0, 0.012]}><meshBasicMaterial map={cut} /></mesh>
			{side([cx, cy, -depth], [0, 0, 0], w, h, PAL.concreteIn, back)}
			{side([x0, cy, -depth / 2], [0, Math.PI / 2, 0], depth, h, '#A29C86')}
			{side([x1, cy, -depth / 2], [0, -Math.PI / 2, 0], depth, h, '#A29C86')}
			{side([cx, y0, -depth / 2], [-Math.PI / 2, 0, 0], w, depth, PAL.floor)}
			{side([cx, y1, -depth / 2], [Math.PI / 2, 0, 0], w, depth, '#B9AF8C')}
			<Ball rad={0.11} p={[cx, y1 - 0.06, -depth / 2]} c="#FFFBE8" line={1.6} />
			<pointLight position={[cx, y1 - 0.45, -depth / 2 + 0.2]} intensity={2.2} distance={5} decay={1.4} color="#FFF1D2" />
			{children}
		</>
	);
};

export const Window: React.FC<{p: V3; w?: number; h?: number}> = ({p, w = 0.95, h = 1.05}) => (
	<group position={p}>
		<Box d={[w + 0.16, h + 0.16, 0.1]} c={PAL.frame} round={0.01} />
		<Box d={[w, h, 0.1]} p={[0, 0, 0.03]} c={PAL.glass} round={0.005} line={0} />
		<Box d={[0.06, h, 0.1]} p={[0, 0, 0.05]} c={PAL.frame} round={0.01} line={0} />
		<Box d={[w + 0.34, 0.12, 0.24]} p={[0, -h / 2 - 0.12, 0.06]} c={PAL.trim} round={0.02} />
	</group>
);

/** The building the story is about: two flat-roofed storeys, door, windows, awning, pots. */
export const Shop: React.FC<{p?: V3}> = ({p = [0, 0, 0]}) => (
	<group position={p}>
		<Box d={[8, 3, 4]} p={[0, 1.5, 0]} c={PAL.wall} round={0.02} />
		<Box d={[8.3, 0.2, 4.3]} p={[0, 3.05, 0]} c={PAL.trim} round={0.04} />
		<Box d={[5, 2.6, 3.4]} p={[-1.5, 4.4, -0.3]} c={PAL.wall} round={0.02} />
		<Box d={[5.3, 0.2, 3.7]} p={[-1.5, 5.75, -0.3]} c={PAL.trim} round={0.04} />
		<Window p={[-2.7, 4.45, 1.42]} /><Window p={[-0.4, 4.45, 1.42]} />
		<Window p={[-2.2, 1.6, 2.02]} w={1.7} /><Window p={[2.5, 1.6, 2.02]} w={1.2} />
		<Box d={[1.15, 2.2, 0.12]} p={[0.4, 1.1, 2.03]} c={PAL.wood} round={0.02} />
		<Box d={[0.02, 2.1, 0.02]} p={[0.4, 1.1, 2.1]} c={PAL.frame} round={0.005} line={0} />
		<Ball rad={0.05} p={[0.78, 1.1, 2.13]} c="#E5B93C" line={1.4} />
		{[-1.35, -1, -0.65, -0.3, 0.05].map((k, i) => (
			<Box key={i} d={[0.42, 0.07, 0.95]} p={[-2.2 + (k + 0.65) * 1.2, 2.62, 2.42]} r={[0.45, 0, 0]} c={i % 2 ? '#F5EFE0' : PAL.hero} round={0.02} line={1.8} />
		))}
		{[-3.5, 1.5, 3.6].map((x) => (
			<group key={x} position={[x, 0, 2.5]}>
				<Box d={[0.34, 0.34, 0.34]} p={[0, 0.17, 0]} c={PAL.pot} round={0.08} />
				<Ball rad={0.32} p={[0, 0.58, 0]} c={PAL.bush} />
			</group>
		))}
	</group>
);

/** Limb from point a to point b. */
export const Bone: React.FC<{a: V3; b: V3; rad: number; c: string; line?: number}> = ({a, b, rad, c, line}) => {
	const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length();
	const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.normalize());
	return <group position={a} quaternion={q}><Limb rad={rad} len={Math.round(len * 1000) / 1000} c={c} line={line} /></group>;
};
/** Shoulder, elbow and hand for a hand target; the elbow falls down and outwards. */
const twoBone = (s: V3, target: V3, sx: number): {s: V3; e: V3; h: V3} => {
	const A = 0.27, B = 0.29, S = new THREE.Vector3(...s), d = new THREE.Vector3(...target).sub(S);
	const len = Math.min(d.length(), A + B - 0.004), u = d.normalize();
	const along = (A * A - B * B + len * len) / (2 * len), out = Math.sqrt(Math.max(0, A * A - along * along));
	const hint = new THREE.Vector3(sx * 0.7, -1, -0.15); hint.addScaledVector(u, -hint.dot(u)).normalize();
	const e = S.clone().addScaledVector(u, along).addScaledVector(hint, out), h = S.clone().addScaledVector(u, len);
	return {s, e: e.toArray() as V3, h: h.toArray() as V3};
};

export type Arm = {sh?: V3; el?: V3};
export type Look = {top: string; pants?: string; hair?: string; skin?: string; coat?: string; bun?: boolean; mask?: string; glasses?: boolean};
export type PersonProps = {p?: V3; rotY?: number; look: Look; armL?: Arm; armR?: Arm; headY?: number; headX?: number; mood?: 'smile' | 'flat' | 'open' | 'sad'; blush?: number; holdR?: React.ReactNode; holdL?: React.ReactNode; s?: number;
	/** hand targets in the person's own metres (feet = 0); they win over armL / armR */
	handL?: V3; handR?: V3;
	/** where the pupils look, −1…1 */
	gaze?: [number, number];
	/** shoulders up, 0…1 */
	shrug?: number;
	/** 1 = eyes shut */
	blink?: number;
	/** talking: how open the mouth is, 0…1 (wins over `mood` while > 0.15) */
	mouth?: number;
	/** only the head (for a seated or lying body built elsewhere) */
	headOnly?: boolean};
/** Cartoon person: ball head, hair cap, big eyes, barrel torso, capsule limbs. Origin at the feet, ≈ 1.8 tall.
 *  `sh` turns the arm at the shoulder, `el` at the elbow (radians); L / R are screen left / right facing us. */
export const Person: React.FC<PersonProps> = ({p = [0, 0, 0], rotY = 0, look, armL = {}, armR = {}, headY = 0, headX = 0, mood = 'smile', blush = 0, holdL, holdR, handL, handR, gaze = [0, 0], shrug = 0, blink = 0, mouth: talk = 0, headOnly = false, s: size = 1}) => {
	const L = 2.2;
	const {top, pants = PAL.jeans, hair: hairC = PAL.hair, skin = PAL.skin, coat} = look;
	const sleeve = coat ?? top;
	const torso = useMemo(() => new THREE.CapsuleGeometry(0.235, 0.22, 10, 28), []);
	const hair = useMemo(() => new THREE.SphereGeometry(0.212, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.47), []);
	const mouth = useMemo(() => new THREE.TorusGeometry(0.05, 0.011, 8, 16, Math.PI), []);
	const coatG = useMemo(() => new THREE.CylinderGeometry(0.225, 0.29, 0.5, 28), []);
	const reach = (sx: number, hand: V3) => {
		const j = twoBone([sx * 0.265, 1.24 + shrug * 0.07, 0], hand, sx);
		return (
			<>
				<Bone a={j.s} b={j.e} rad={0.078} c={sleeve} line={L} />
				<Bone a={j.e} b={j.h} rad={coat ? 0.07 : 0.058} c={coat ?? skin} line={L} />
				<Ball rad={0.072} p={j.h} c={skin} line={L} />
			</>
		);
	};
	const arm = (sx: number, a: Arm, hold?: React.ReactNode) => (
		<group position={[sx * 0.265, 1.24 + shrug * 0.07, 0]} rotation={a.sh ?? [0, 0, sx * 0.1]}>
			<Limb rad={0.078} len={0.24} c={sleeve} line={L} />
			<group position={[0, -0.27, 0]} rotation={a.el ?? [0, 0, 0]}>
				<Limb rad={coat ? 0.07 : 0.058} len={0.22} c={coat ?? skin} line={L} />
				<Ball rad={0.07} p={[0, -0.29, 0]} c={skin} line={L} />
				{hold ? <group position={[0, -0.33, 0.06]}>{hold}</group> : null}
			</group>
		</group>
	);
	return (
		<group position={p} rotation={[0, rotY, 0]} scale={size}>
			{headOnly ? null : <>
			{[-1, 1].map((s) => (
				<group key={s} position={[s * 0.115, 0.74, 0]}>
					<Limb rad={0.105} len={0.56} c={pants} line={L} />
					<Box d={[0.19, 0.12, 0.32]} p={[0, -0.68, 0.05]} c={PAL.shoe} round={0.055} line={L} />
				</group>
			))}
			<Solid g={torso} c={coat ?? top} p={[0, 1.07, 0]} s={[1, 1, 0.8]} line={L} />
			{coat ? (
				<>
					<Solid g={coatG} c={coat} p={[0, 0.72, 0]} s={[1, 1, 0.82]} line={L} />
					<Box d={[0.012, 0.72, 0.012]} p={[0, 0.86, 0.225]} r={[-0.08, 0, 0]} c="#9AA3A8" round={0.004} line={0} />
					<Box d={[0.15, 0.2, 0.02]} p={[0, 1.27, 0.165]} r={[-0.35, 0, 0]} c={top} round={0.008} line={1.2} />
					<Box d={[0.11, 0.08, 0.02]} p={[0.12, 1.04, 0.185]} r={[-0.05, 0.35, 0]} c={coat} round={0.008} line={1.2} />
				</>
			) : (
				<>
					<Box d={[0.44, 0.16, 0.34]} p={[0, 0.74, 0]} c={pants} round={0.07} line={L} />
					<Box d={[0.46, 0.075, 0.38]} p={[0, 0.82, 0]} c={PAL.hair} round={0.035} line={L} />
					<Box d={[0.08, 0.07, 0.03]} p={[0, 0.82, 0.19]} c="#E5B93C" round={0.012} line={1.2} />
				</>
			)}
			{handL ? reach(-1, handL) : arm(-1, armL, holdL)}{handR ? reach(1, handR) : arm(1, armR, holdR)}
			</>}
			<group position={[0, 1.6, 0]} rotation={[headX, headY, 0]}>
				<Ball rad={0.2} c={skin} s={[1, 1.1, 1]} line={L} />
				<Solid g={hair} c={hairC} p={[0, 0.03, -0.015]} r={[-0.28, 0, 0]} s={[1.03, 1.08, 1.03]} line={L} />
				{look.bun ? <><Ball rad={0.095} c={hairC} p={[0, 0.27, -0.1]} line={L} /><Ball rad={0.2} c={hairC} p={[0, -0.02, -0.05]} s={[1.08, 1.1, 0.9]} line={L} /></> : null}
				{[-1, 1].map((s) => (
					<group key={s}>
						<Ball rad={0.043} p={[s * 0.075, 0.01, 0.175]} s={[0.85, 1.15 * (1 - 0.92 * blink), 0.5]} c="#FFFFFF" line={1.2} />
						<Ball rad={0.022} p={[s * 0.07 + gaze[0] * 0.016, 0.008 + gaze[1] * 0.02, 0.197]} s={[1, 1.2 * (1 - 0.95 * blink), 0.5]} c={PAL.ink} line={0} />
						{blush > 0 ? <Ball rad={0.04 * blush} p={[s * 0.12, -0.06, 0.152]} s={[1, 0.7, 0.3]} c="#E8584A" line={0} /> : null}
						{mood === 'sad' || mood === 'flat' ? <Box d={[0.075, 0.016, 0.014]} p={[s * 0.078, 0.085, 0.185]} r={[0, 0, mood === 'sad' ? -s * 0.35 : 0]} c={hairC} round={0.006} line={0} /> : null}
					</group>
				))}
				{look.mask ? <Box d={[0.2, 0.1, 0.06]} p={[0, -0.215, 0.12]} r={[0.45, 0, 0]} c={look.mask} round={0.028} line={1.4} /> : null}
				<Ball rad={0.032} p={[0, -0.045, 0.205]} c={skin} line={1.4} />
				{talk > 0.15 ? <Ball rad={0.036} p={[0, -0.112, 0.17]} s={[1.05, 0.35 + 0.85 * talk, 0.5]} c="#7A2A22" line={1.2} />
					: mood === 'smile' ? <Solid g={mouth} c={PAL.ink} p={[0, -0.085, 0.178]} r={[0.2, 0, Math.PI]} line={0} />
					: mood === 'sad' ? <Solid g={mouth} c={PAL.ink} p={[0, -0.125, 0.172]} r={[0.2, 0, 0]} s={[0.75, 0.6, 1]} line={0} />
					: mood === 'open' ? <Ball rad={0.034} p={[0, -0.115, 0.17]} s={[1, 1.1, 0.5]} c="#7A2A22" line={1.2} />
					: <Box d={[0.085, 0.014, 0.014]} p={[0, -0.115, 0.178]} c={PAL.ink} round={0.006} line={0} />}
			</group>
		</group>
	);
};

export const Crate: React.FC<{p: V3; s?: number; r?: number}> = ({p, s = 0.5, r = 0}) => (
	<group position={[p[0], p[1] + s / 2, p[2]]} rotation={[0, r, 0]}>
		<Box d={[s, s, s]} c={PAL.crate} round={0.03} />
		<Box d={[s * 0.14, s * 1.01, s * 1.02]} c="#E9D9A8" round={0.005} line={0} />
	</group>
);

/** Soft daylight from the front left: shadows fall right and back, never black. */
export const Daylight: React.FC = () => (
	<>
		<hemisphereLight args={['#FFFFFF', '#C9B48E', 2.1]} />
		<directionalLight position={[-6, 11, 12]} intensity={1.5} color="#FFF3DA" castShadow
			shadow-mapSize={[4096, 4096]} shadow-radius={5} shadow-bias={-0.0006} shadow-normalBias={0.06}
			shadow-camera-left={-11} shadow-camera-right={11} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-far={40} />
	</>
);
