// Low-poly diorama kit (style.md §6): every prop is boxes, prisms and faceted spheres with flat
// shading, no textures except text / UI planes (tex.ts). Units: 1 ≈ 1 m; figures ≈ 1.8 tall.
import React from 'react';
import * as THREE from 'three';

export type V3 = [number, number, number];
export type Env = 'night' | 'morning';

export const PAL = {
	// night (reference)
	sky: '#22304A',
	skyLow: '#2E3E5C',
	cityA: '#2A3852',
	cityB: '#33435F',
	window: '#F2C46B',
	asphalt: '#2B3140',
	lane: '#C9CED8',
	sidewalk: '#565C68',
	curb: '#6E7480',
	// buildings
	brick: '#B8684A',
	brickDark: '#8E4C36',
	warm: '#F3B47A',
	teal: '#2F6A74',
	tealLight: '#CFEDEA',
	glass: '#BFE3F0',
	sign: '#1E2530',
	floor: '#D9CDB8',
	wall: '#E9E2D4',
	wood: '#B58A5E',
	woodDark: '#8A6442',
	// people
	skin: '#E8B98A',
	hair: '#4A3226',
	shoe: '#EDEDED',
	// props
	plant: '#4F8A4B',
	pot: '#B5643E',
	white: '#F4F2EC',
	ink: '#1E2330',
	screenOff: '#14181F',
	// meaning colours (style.md §3)
	yellow: '#F2CC48',
	coral: '#FA7656',
	green: '#3CD678',
};

/** Ground / sky / light per time of day (morning added 2026-12-10, pilot storyboard). */
export const ENV = {
	night: {skyTop: '#22304C', skyLow: '#3A4E76', fog: '#2E3C5E', hemiSky: '#C2D0F0', hemiGround: '#4A5470', hemi: 1.6, sun: '#C9D5F4', sunI: 0.75, sunPos: [-6, 12, 8] as V3, cityWin: 0.9, street: '#2B3140', walk: '#565C68'},
	morning: {skyTop: '#9CC3E6', skyLow: '#F4D9BC', fog: '#D9DFE6', hemiSky: '#FFF4E2', hemiGround: '#9AA0AE', hemi: 1.35, sun: '#FFE2B8', sunI: 1.1, sunPos: [10, 9, 10] as V3, cityWin: 0, street: '#5D6472', walk: '#9CA1AA'},
};

const mat = (c: string, e?: string, ei = 0, o?: number) => (
	<meshStandardMaterial color={c} flatShading roughness={0.92} metalness={0} emissive={e ?? '#000000'} emissiveIntensity={ei} transparent={o !== undefined} opacity={o ?? 1} />
);

/** Flat-shaded box. */
export const B: React.FC<{p?: V3; s: V3; c: string; r?: V3; e?: string; ei?: number; o?: number; shadow?: boolean}> = ({p = [0, 0, 0], s, c, r = [0, 0, 0], e, ei = 0, o, shadow = true}) => (
	<mesh position={p} rotation={r} castShadow={shadow && o === undefined} receiveShadow>
		<boxGeometry args={s} />
		{mat(c, e, ei, o)}
	</mesh>
);

export const Cyl: React.FC<{p?: V3; r: number; r2?: number; h: number; c: string; seg?: number; rot?: V3; e?: string; ei?: number}> = ({p = [0, 0, 0], r, r2, h, c, seg = 8, rot = [0, 0, 0], e, ei}) => (
	<mesh position={p} rotation={rot} castShadow receiveShadow>
		<cylinderGeometry args={[r2 ?? r, r, h, seg]} />
		{mat(c, e, ei)}
	</mesh>
);

/** Faceted sphere (low-poly hair, head, balloon). */
export const Facet: React.FC<{p?: V3; r: number; c: string; detail?: number; scale?: V3}> = ({p = [0, 0, 0], r, c, detail = 0, scale = [1, 1, 1]}) => (
	<mesh position={p} scale={scale} castShadow>
		<icosahedronGeometry args={[r, detail]} />
		{mat(c)}
	</mesh>
);

/** Unlit textured plane (signs, screens). */
export const Panel: React.FC<{p?: V3; r?: V3; w: number; h: number; map: THREE.Texture; glow?: number}> = ({p = [0, 0, 0], r = [0, 0, 0], w, h, map, glow = 1}) => (
	<mesh position={p} rotation={r}>
		<planeGeometry args={[w, h]} />
		<meshBasicMaterial map={map} toneMapped={false} color={new THREE.Color(glow, glow, glow)} />
	</mesh>
);

const E = (x: number, y: number, z = 0) => new THREE.Euler(x, y, z, 'YXZ');

export type Arm = {sh?: V3; el?: number};
export type Look = {top: string; pants: string; hair: string; hairStyle: 'short' | 'bun' | 'cap'; beard?: boolean; coat?: boolean; skin?: string};

/** Blocky person (§1): box torso, two-part box arms and legs, box head, dot eyes, faceted hair. */
export const Figure: React.FC<{
	p?: V3; rotY?: number; look: Look; pose?: 'stand' | 'sit'; seat?: number; walk?: number;
	armL?: Arm; armR?: Arm; headYaw?: number; headPitch?: number; hold?: React.ReactNode; holdSide?: 'L' | 'R';
}> = ({p = [0, 0, 0], rotY = 0, look, pose = 'stand', seat = 0.48, walk = 0, armL = {}, armR = {}, headYaw = 0, headPitch = 0, hold, holdSide = 'R'}) => {
	const skin = look.skin ?? PAL.skin;
	const hip = pose === 'sit' ? seat : 0.86;
	const sw = pose === 'stand' ? Math.sin(walk) * 0.55 : 0;
	const leg = (x: number, s: number) =>
		pose === 'sit' ? (
			<group key={x} position={[x, hip, 0]}>
				<B p={[0, 0, 0.21]} s={[0.2, 0.2, 0.44]} c={look.pants} />
				<B p={[0, -hip / 2 + 0.02, 0.42]} s={[0.19, hip - 0.04, 0.2]} c={look.pants} />
				<B p={[0, -hip + 0.04, 0.47]} s={[0.21, 0.08, 0.3]} c={PAL.shoe} />
			</group>
		) : (
			<group key={x} position={[x, hip, 0]} rotation={[s, 0, 0]}>
				<B p={[0, -0.41, 0]} s={[0.2, 0.82, 0.22]} c={look.pants} />
				<B p={[0, -0.82, 0.05]} s={[0.22, 0.08, 0.32]} c={PAL.shoe} />
			</group>
		);
	const torsoH = 0.6;
	const top = look.coat ? PAL.white : look.top;
	const arm = (side: -1 | 1, a: Arm, swing: number) => {
		const sh = a.sh ?? [swing, 0, 0];
		const el = a.el ?? 0;
		const isHold = hold && ((holdSide === 'R' && side === 1) || (holdSide === 'L' && side === -1));
		return (
			<group key={side} position={[side * 0.32, hip + 0.56, 0]} rotation={E(sh[0], sh[1], sh[2])}>
				<B p={[0, -0.15, 0]} s={[0.14, 0.32, 0.16]} c={top} />
				<group position={[0, -0.3, 0]} rotation={[el, 0, 0]}>
					<B p={[0, -0.13, 0]} s={[0.13, 0.28, 0.15]} c={look.coat ? PAL.white : top} />
					<B p={[0, -0.31, 0]} s={[0.12, 0.11, 0.13]} c={skin} />
					{isHold && <group position={[0, -0.36, 0.02]}>{hold}</group>}
				</group>
			</group>
		);
	};
	return (
		<group position={p} rotation={[0, rotY, 0]}>
			{leg(-0.11, sw)}
			{leg(0.11, -sw)}
			<B p={[0, hip + torsoH / 2 - 0.02, 0]} s={[0.5, torsoH, 0.3]} c={top} />
			{look.coat && <B p={[0, hip - 0.05, 0]} s={[0.52, 0.22, 0.32]} c={PAL.white} />}
			{arm(-1, armL, -sw)}
			{arm(1, armR, sw)}
			<B p={[0, hip + 0.64, 0]} s={[0.14, 0.1, 0.14]} c={skin} />
			<group position={[0, hip + 0.66, 0]} rotation={E(headPitch, headYaw)}>
				<B p={[0, 0.19, 0]} s={[0.34, 0.34, 0.32]} c={skin} />
				<B p={[-0.08, 0.22, 0.165]} s={[0.05, 0.05, 0.01]} c="#1A1A1A" />
				<B p={[0.08, 0.22, 0.165]} s={[0.05, 0.05, 0.01]} c="#1A1A1A" />
				{look.hairStyle === 'short' && <Facet p={[0, 0.36, -0.03]} r={0.21} c={look.hair} scale={[1, 0.5, 1]} />}
				{look.hairStyle === 'bun' && (
					<>
						<B p={[0, 0.37, -0.02]} s={[0.36, 0.08, 0.36]} c={look.hair} />
						<B p={[0, 0.2, -0.17]} s={[0.36, 0.34, 0.04]} c={look.hair} />
						<Facet p={[0, 0.45, -0.1]} r={0.12} c={look.hair} />
					</>
				)}
				{look.hairStyle === 'cap' && <B p={[0, 0.37, -0.01]} s={[0.36, 0.08, 0.35]} c={look.hair} />}
				{look.beard && <B p={[0, 0.06, 0.15]} s={[0.3, 0.1, 0.04]} c={look.hair} />}
			</group>
		</group>
	);
};

/** Pose presets (shoulder Euler YXZ + elbow bend). Side: R = +x. */
export const ARMS = {
	cheekR: {sh: [-1.25, -0.55, 0] as V3, el: -1.95},
	cheekL: {sh: [-1.25, 0.55, 0] as V3, el: -1.95},
	phoneR: {sh: [-0.35, -0.35, 0] as V3, el: -1.25},
	phoneL: {sh: [-0.35, 0.35, 0] as V3, el: -1.25},
	restSit: {sh: [-0.35, 0, 0] as V3, el: -0.5},
	tool: {sh: [-0.9, -0.2, 0] as V3, el: -0.9},
};

/** Hand-held phone (≈ 0.08 × 0.16 m scaled up ×1.6 for readability); screen texture optional. */
export const Phone: React.FC<{screen?: THREE.Texture; lit?: number; scale?: number; r?: V3}> = ({screen, lit = 0, scale = 1.6, r = [-0.4, 0, 0]}) => (
	<group scale={scale} rotation={r}>
		<B s={[0.09, 0.17, 0.012]} c="#20242C" />
		{screen ? (
			<Panel p={[0, 0, 0.007]} w={0.08} h={0.155} map={screen} glow={0.35 + 0.65 * lit} />
		) : (
			<B p={[0, 0, 0.007]} s={[0.08, 0.155, 0.002]} c={lit > 0 ? '#BFF5DA' : PAL.screenOff} e="#9FF0C8" ei={lit * 2.2} shadow={false} />
		)}
	</group>
);

/** Night city backdrop: rows of boxes with lit windows. Deterministic. */
export const City: React.FC<{z?: number; env: Env}> = ({z = -14, env}) => {
	const blocks: React.ReactNode[] = [];
	let seed = 7;
	const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
	const m = env === 'morning';
	for (let i = -9; i <= 9; i++) {
		const h = 5 + rnd() * 8;
		const w = 2.4 + rnd() * 1.6;
		const x = i * 3.2;
		const zz = z - rnd() * 3;
		blocks.push(<B key={`b${i}`} p={[x, h / 2, zz]} s={[w, h, 2.5]} c={m ? (i % 2 ? '#8E9DB4' : '#A4B0C3') : i % 2 ? PAL.cityA : PAL.cityB} />);
		for (let k = 0; k < 5; k++) {
			const lit = rnd() > 0.55;
			const wx = x - w / 3 + rnd() * w * 0.6;
			const wy = 1.5 + rnd() * (h - 2);
			if (lit || m) blocks.push(<B key={`w${i}-${k}`} p={[wx, wy, zz + 1.27]} s={[0.4, 0.5, 0.02]} c={m ? '#C9D6E6' : PAL.window} e={PAL.window} ei={m ? 0 : 0.9} shadow={false} />);
		}
	}
	return <group>{blocks}</group>;
};

/** Street: asphalt, lane marks, sidewalk with curb, back lot. */
export const Street: React.FC<{env: Env}> = ({env}) => {
	const e = ENV[env];
	return (
		<group>
			<B p={[0, -0.05, 4.2]} s={[80, 0.1, 8]} c={e.street} />
			{Array.from({length: 20}, (_, i) => (
				<B key={i} p={[-38 + i * 4, 0.01, 4.4]} s={[1.6, 0.02, 0.12]} c={PAL.lane} shadow={false} />
			))}
			<B p={[0, 0.08, -0.6]} s={[80, 0.16, 2.4]} c={e.walk} />
			<B p={[0, 0.1, 0.6]} s={[80, 0.2, 0.2]} c={PAL.curb} />
			<B p={[0, 0.05, -12]} s={[80, 0.1, 20]} c={env === 'night' ? '#1F2636' : '#7F8796'} />
		</group>
	);
};

export const Plant: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
	<group position={p} scale={s}>
		<B p={[0, 0.2, 0]} s={[0.4, 0.4, 0.4]} c={PAL.pot} />
		<mesh position={[0, 0.72, 0]} castShadow>
			<coneGeometry args={[0.34, 0.8, 5]} />
			<meshStandardMaterial color={PAL.plant} flatShading />
		</mesh>
	</group>
);

/** Wall clock; hours as a decimal (11 = 11:00). */
export const Clock: React.FC<{p: V3; hours: number; r?: V3; size?: number}> = ({p, hours, r = [0, 0, 0], size = 0.45}) => {
	const h = (hours % 12) / 12 * Math.PI * 2;
	const m = (hours % 1) * Math.PI * 2;
	return (
		<group position={p} rotation={r}>
			<Cyl r={size} h={0.06} c={PAL.white} seg={16} rot={[Math.PI / 2, 0, 0]} />
			<Cyl r={size + 0.04} h={0.05} c={PAL.ink} seg={16} rot={[Math.PI / 2, 0, 0]} p={[0, 0, -0.01]} />
			<group position={[0, 0, 0.04]} rotation={[0, 0, -h]}>
				<B p={[0, size * 0.25, 0]} s={[0.05, size * 0.5, 0.02]} c={PAL.ink} shadow={false} />
			</group>
			<group position={[0, 0, 0.05]} rotation={[0, 0, -m]}>
				<B p={[0, size * 0.36, 0]} s={[0.035, size * 0.72, 0.02]} c={PAL.ink} shadow={false} />
			</group>
		</group>
	);
};
