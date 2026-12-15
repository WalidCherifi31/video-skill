// The hero object in the arch (style.md §6, user 2026-12-14: 3D with three.js): a dental chair on a white podium,
// built from code primitives, soft studio light, no ink outline (a soft render, not story-telling's outlined look).
// Units: 1 ≈ 179 px at the film's camera (fov 30, z 20, 1920 px tall). `dim` 0 → 1 turns the colours gray (§5b).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {C} from './palette';

type V3 = [number, number, number];
export const PX = 1920 / (2 * 20 * Math.tan((15 * Math.PI) / 180)); // px per unit at z = 0
/** screen (px, 1080 × 1920 frame) → world (units, z = 0) */
export const W = (x: number, y: number): V3 => [(x - 540) / PX, (960 - y) / PX, 0];

const GRAY = new THREE.Color('#A7B0AD');
const col = (hex: string, dim: number) => new THREE.Color(hex).lerp(GRAY, dim * 0.85);

const RBox: React.FC<{d: V3; p?: V3; r?: V3; c: string; dim: number; round?: number; rough?: number}> = ({d, p = [0, 0, 0], r = [0, 0, 0], c, dim, round = 0.08, rough = 0.45}) => {
	const g = useMemo(() => new RoundedBoxGeometry(d[0], d[1], d[2], 4, Math.min(round, ...d.map((x) => x / 2.01))), [d[0], d[1], d[2], round]);
	return (
		<mesh geometry={g} position={p} rotation={r} castShadow receiveShadow>
			<meshStandardMaterial color={col(c, dim)} roughness={rough} metalness={0} />
		</mesh>
	);
};
const Cyl: React.FC<{r: number; h: number; p?: V3; rot?: V3; c: string; dim: number; r2?: number; e?: number}> = ({r, h, p = [0, 0, 0], rot = [0, 0, 0], c, dim, r2, e = 0}) => (
	<mesh position={p} rotation={rot} castShadow receiveShadow>
		<cylinderGeometry args={[r2 ?? r, r, h, 48]} />
		<meshStandardMaterial color={col(c, dim)} roughness={0.4} metalness={0} emissive={col(c, dim)} emissiveIntensity={e} />
	</mesh>
);

const GREEN = '#0B9A66', GREEN_D = '#08774F', WHITE = '#F2F6F5', METAL = '#B8C2BF';

/** the chair; origin = podium top centre */
export const DentalChair: React.FC<{dim?: number}> = ({dim = 0}) => {
	const y0 = 0;
	return (
		<group>
			{/* base + column */}
			<RBox d={[1.5, 0.14, 1.0]} p={[0.1, y0 + 0.07, 0]} c={WHITE} dim={dim} />
			<Cyl r={0.24} h={1.0} p={[0.1, y0 + 0.6, 0]} c={METAL} dim={dim} />
			<RBox d={[0.9, 0.16, 0.7]} p={[0.1, y0 + 1.06, 0]} c={WHITE} dim={dim} />
			{/* seat */}
			<RBox d={[1.6, 0.34, 1.25]} p={[0.15, y0 + 1.3, 0]} c={GREEN} dim={dim} round={0.16} rough={0.35} />
			{/* backrest, leaning back */}
			<RBox d={[0.32, 1.75, 1.15]} p={[-0.98, y0 + 2.1, 0]} r={[0, 0, 0.45]} c={GREEN} dim={dim} round={0.15} rough={0.35} />
			{/* headrest */}
			<RBox d={[0.26, 0.5, 0.62]} p={[-1.5, y0 + 3.2, 0]} r={[0, 0, 0.45]} c={GREEN_D} dim={dim} round={0.12} rough={0.35} />
			{/* leg rest, sloping down */}
			<RBox d={[1.35, 0.3, 1.1]} p={[1.55, y0 + 0.98, 0]} r={[0, 0, -0.5]} c={GREEN} dim={dim} round={0.14} rough={0.35} />
			<RBox d={[0.16, 0.42, 0.9]} p={[2.15, y0 + 0.5, 0]} r={[0, 0, -0.1]} c={GREEN_D} dim={dim} round={0.07} />
			{/* armrests */}
			{[0.72, -0.72].map((z) => (
				<group key={z}>
					<RBox d={[0.95, 0.13, 0.18]} p={[-0.05, y0 + 1.78, z]} c={WHITE} dim={dim} round={0.06} />
					<Cyl r={0.05} h={0.36} p={[-0.05, y0 + 1.56, z]} c={METAL} dim={dim} />
				</group>
			))}
			{/* lamp: pole behind, arm over the seat, head looking down */}
			<Cyl r={0.07} h={3.3} p={[-1.75, y0 + 1.65, -0.75]} c={METAL} dim={dim} />
			<Cyl r={0.055} h={2.1} p={[-0.75, y0 + 3.3, -0.75]} rot={[0, 0, Math.PI / 2]} c={METAL} dim={dim} />
			<Cyl r={0.05} h={0.5} p={[0.3, y0 + 3.08, -0.75]} c={METAL} dim={dim} />
			<RBox d={[0.8, 0.26, 0.5]} p={[0.3, y0 + 2.8, -0.75]} r={[0, 0, 0.12]} c={WHITE} dim={dim} round={0.12} />
			<Cyl r={0.2} h={0.04} p={[0.3, y0 + 2.66, -0.75]} r2={0.2} c={'#FFF4CF'} dim={dim} e={0.6 * (1 - dim)} />
		</group>
	);
};

/** podium (§6): white disc with a mint rim; origin = its top centre */
export const Podium: React.FC<{r?: number; dim?: number}> = ({r = 2.15, dim = 0}) => (
	<group>
		<Cyl r={r} h={0.5} p={[0, -0.25, 0]} c={WHITE} dim={dim} />
		<mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
			<torusGeometry args={[r - 0.02, 0.05, 16, 96]} />
			<meshStandardMaterial color={col(C.accent, dim)} emissive={col(C.glow, dim)} emissiveIntensity={0.4} roughness={0.5} />
		</mesh>
		<Cyl r={r * 0.82} h={0.06} p={[0, 0.0, 0]} c={'#E9F2EF'} dim={dim} />
	</group>
);

/** lights for the hero object (inside a ThreeCanvas) */
export const StudioLight: React.FC = () => (
	<>
		<ambientLight intensity={0.95} />
		<hemisphereLight args={['#ffffff', '#cfe9df', 0.7]} />
		<directionalLight position={[5, 9, 9]} intensity={1.7} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
		<directionalLight position={[-6, 3, 6]} intensity={0.45} />
	</>
);

/** the chair on its podium, the podium's top centre at screen (x, y); turn in radians, `s` overall scale */
export const ChairOnPodium: React.FC<{x: number; y: number; turn: number; dim?: number; s?: number}> = ({x, y, turn, dim = 0, s = 1}) => (
	<group position={W(x, y)} scale={s}>
		<group rotation={[0.2, 0, 0]}>
			<Podium dim={dim * 0.25} r={2.2} />
			<group rotation={[0, turn, 0]} scale={0.8}>
				<DentalChair dim={dim} />
			</group>
		</group>
	</group>
);
