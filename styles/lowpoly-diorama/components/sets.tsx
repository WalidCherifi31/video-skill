// Sets of the pilot world (style.md §5b, storyboard "Sets"): street with two clinics, our clinic
// inside, Sara's room, the phone close-up. Each set is one group in one shared world, placed apart,
// so a camera move can fly from one to the next.
import React from 'react';
import * as THREE from 'three';
import {ARMS, B, City, Clock, Cyl, ENV, Env, Facet, Figure, Look, Panel, PAL, Phone, Plant, Street, V3} from './World';
import {Draw, rrect, text, toothPath, useCanvasTexture} from './tex';

// ---------- shared pieces ----------

export const Lights: React.FC<{env: Env}> = ({env}) => {
	const e = ENV[env];
	return (
		<>
			<hemisphereLight args={[e.hemiSky, e.hemiGround, e.hemi]} />
			<directionalLight
				position={e.sunPos}
				intensity={e.sunI}
				color={e.sun}
				castShadow
				shadow-mapSize={[2048, 2048]}
				shadow-camera-left={-14}
				shadow-camera-right={14}
				shadow-camera-top={14}
				shadow-camera-bottom={-14}
				shadow-bias={-0.0004}
			/>
		</>
	);
};

/** Ground ring under a subject (style.md §1): grows with g (0..1). */
export const Ring: React.FC<{p: V3; color: string; g?: number; r?: number}> = ({p, color, g = 1, r = 0.75}) =>
	g <= 0 ? null : (
		<group position={p}>
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
				<ringGeometry args={[r * g * 0.86, r * g, 40]} />
				<meshBasicMaterial color={color} transparent opacity={0.9} toneMapped={false} />
			</mesh>
			<mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
				<circleGeometry args={[r * g * 0.86, 40]} />
				<meshBasicMaterial color={color} transparent opacity={0.16} toneMapped={false} />
			</mesh>
		</group>
	);

const signDraw = (label: string, tile: string, lit: boolean): Draw => (ctx, w, h) => {
	ctx.fillStyle = PAL.sign;
	ctx.fillRect(0, 0, w, h);
	const s = h * 0.62;
	ctx.save();
	ctx.translate(w - h * 0.2 - s, (h - s) / 2);
	ctx.fillStyle = tile;
	rrect(ctx, 0, 0, s, s, s * 0.22);
	ctx.fill();
	ctx.translate(s * 0.18, s * 0.16);
	ctx.scale((s * 0.64) / 100, (s * 0.64) / 100);
	ctx.fillStyle = '#FFFFFF';
	ctx.fill(toothPath());
	ctx.restore();
	text(ctx, label, w - h * 0.42 - s, h * 0.54, 800, h * 0.5, lit ? '#FFFFFF' : '#C9CED8');
};

/** Soft glow disc (screen light on a surface): additive radial gradient. */
const haloTex = (() => {
	let t: THREE.CanvasTexture | null = null;
	return () => {
		if (t) return t;
		const c = document.createElement('canvas');
		c.width = c.height = 128;
		const g = c.getContext('2d')!;
		const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
		r.addColorStop(0, 'rgba(255,255,255,1)');
		r.addColorStop(0.35, 'rgba(255,255,255,0.45)');
		r.addColorStop(1, 'rgba(255,255,255,0)');
		g.fillStyle = r;
		g.fillRect(0, 0, 128, 128);
		t = new THREE.CanvasTexture(c);
		return t;
	};
})();

export const Halo: React.FC<{p: V3; r: number; color: string; o?: number; flat?: boolean}> = ({p, r, color, o = 1, flat = true}) => (
	<mesh position={p} rotation={flat ? [-Math.PI / 2, 0, 0] : [0, 0, 0]}>
		<planeGeometry args={[r * 2, r * 2]} />
		<meshBasicMaterial map={haloTex()} color={color} transparent opacity={o} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
	</mesh>
);

// ---------- clinic building (front at local z = 0, facing +z) ----------

export type ClinicProps = {
	label: string; body: string; tile: string; inner: string;
	lit?: number; phoneLit?: number; clock?: number; lampOn?: number; badge?: boolean;
	children?: React.ReactNode; env: Env; closedTag?: number;
	/** drawn in the dental chair's own frame (seat centre at the origin, facing +z) */
	patient?: React.ReactNode;
	/** 0..1: the sign turns over and shows label2 (shot 11) */
	signFlip?: number;
	label2?: string;
};

const W = 6.4, D = 5.2, H = 3.4;

export const Clinic: React.FC<ClinicProps & {p: V3}> = ({p, label, body, tile, inner, lit = 1, phoneLit = 0, clock = 10, lampOn = 0, children, env, patient, signFlip = 0, label2}) => {
	const sign = useCanvasTexture(1024, 192, signDraw(label, tile, lit > 0.5), `${label}-${tile}-${lit > 0.5}`);
	const sign2 = useCanvasTexture(1024, 192, signDraw(label2 ?? label, tile, true), `${label2 ?? label}-${tile}-2`);
	const flipA = Math.PI * Math.min(1, Math.max(0, signFlip));
	const dark = 1 - lit;
	const wallC = new THREE.Color(inner).lerp(new THREE.Color('#2B3448'), dark * 0.75).getStyle();
	const floorC = new THREE.Color(PAL.floor).lerp(new THREE.Color('#2A3040'), dark * 0.75).getStyle();
	return (
		<group position={p}>
			{/* shell */}
			<B p={[0, 0.06, -D / 2]} s={[W, 0.12, D]} c={floorC} />
			<B p={[0, H / 2, -D]} s={[W, H, 0.12]} c={wallC} />
			<B p={[-W / 2, H / 2, -D / 2]} s={[0.14, H, D]} c={body} />
			<B p={[W / 2, H / 2, -D / 2]} s={[0.14, H, D]} c={body} />
			<B p={[0, H + 0.45, -D / 2 + 0.05]} s={[W + 0.3, 0.9, D + 0.2]} c={body} />
			{signFlip < 0.5 ? (
				<Panel p={[0, H + 0.45, 0.16]} r={[-flipA, 0, 0]} w={4.2} h={0.79} map={sign} glow={lit > 0.5 || env === 'morning' ? 1 : 0.55} />
			) : (
				<Panel p={[0, H + 0.45, 0.16]} r={[Math.PI - flipA, 0, 0]} w={4.2} h={0.79} map={sign2} glow={1.15} />
			)}
			{/* glass front, door in the middle */}
			<B p={[0, H / 2, 0]} s={[W, H, 0.03]} c={PAL.glass} o={0.12} />
			{[-W / 2 + 0.06, -0.75, 0.75, W / 2 - 0.06].map((x) => (
				<B key={x} p={[x, H / 2, 0.03]} s={[0.1, H, 0.1]} c="#1E2330" />
			))}
			<B p={[0, H - 0.05, 0.03]} s={[W, 0.1, 0.1]} c="#1E2330" />
			<B p={[0, 2.5, 0.03]} s={[1.5, 0.08, 0.08]} c="#1E2330" />
			{/* reception desk + phone */}
			<group position={[1.5, 0, -1.7]}>
				<B p={[0, 0.55, 0]} s={[2.0, 1.0, 0.7]} c={PAL.white} />
				<B p={[0, 1.08, 0.05]} s={[2.1, 0.06, 0.82]} c={PAL.wood} />
				<B p={[0, 0.5, 0.36]} s={[2.0, 0.3, 0.02]} c={tile} />
				<group position={[-0.5, 1.12, 0.02]} rotation={[-Math.PI / 2, 0, 0.35]}>
					<Phone lit={phoneLit} r={[0, 0, 0]} scale={3} />
				</group>
				{phoneLit > 0 && <pointLight position={[-0.5, 1.45, 0.05]} intensity={4.5 * phoneLit} distance={3} color="#BFF5DA" />}
				{phoneLit > 0 && <Halo p={[-0.5, 1.2, 0.02]} r={0.75} color="#9FF0C8" o={0.85 * phoneLit} />}
				<B p={[0.45, 1.36, -0.15]} s={[0.6, 0.42, 0.05]} c="#2A2F3A" />
				<B p={[0.45, 1.13, -0.12]} s={[0.12, 0.06, 0.12]} c="#2A2F3A" />
				{/* empty chair behind the desk */}
				<group position={[0.1, 0, -0.85]}>
					<Cyl p={[0, 0.25, 0]} r={0.05} h={0.5} c="#2A2F3A" />
					<B p={[0, 0.52, 0]} s={[0.55, 0.1, 0.5]} c="#3B4A5E" />
					<B p={[0, 0.85, -0.22]} s={[0.55, 0.6, 0.08]} c="#3B4A5E" />
				</group>
			</group>
			{/* waiting chairs along the left wall */}
			{[-1.0, -1.7].map((z) => (
				<group key={z} position={[-2.75, 0, z]} rotation={[0, Math.PI / 2, 0]}>
					<B p={[0, 0.45, 0]} s={[0.55, 0.1, 0.5]} c={tile} />
					<B p={[0, 0.75, -0.24]} s={[0.55, 0.55, 0.08]} c={tile} />
					<B p={[0, 0.2, 0]} s={[0.08, 0.4, 0.08]} c="#2A2F3A" />
				</group>
			))}
			{/* dental chair, lamp, tray at the back left */}
			<group position={[-1.3, 0, -3.7]} rotation={[0, Math.PI / 2.6, 0]}>
				<Cyl p={[0, 0.2, 0]} r={0.28} h={0.4} c="#C9CED8" />
				{patient}
				<B p={[0, 0.5, 0.1]} s={[0.62, 0.16, 0.8]} c={tile} />
				<B p={[0, 0.82, -0.36]} s={[0.62, 0.68, 0.14]} c={tile} r={[-0.42, 0, 0]} />
				<B p={[0, 1.2, -0.52]} s={[0.36, 0.2, 0.12]} c={tile} r={[-0.42, 0, 0]} />
				<B p={[0, 0.38, 0.72]} s={[0.56, 0.12, 0.6]} c={tile} r={[0.5, 0, 0]} />
				<Cyl p={[0.6, 1.1, -0.6]} r={0.04} h={2.2} c="#C9CED8" />
				<B p={[0.3, 2.2, -0.05]} s={[0.06, 0.06, 0.9]} c="#C9CED8" r={[0, 0.5, 0]} />
				<group position={[0.0, 2.15, 0.45]}>
					<B s={[0.42, 0.14, 0.26]} c="#E8EBEF" e="#FFF3D6" ei={lampOn * 0.9} />
				</group>
				{lampOn > 0 && <pointLight position={[0, 1.7, 0.3]} intensity={1.0 * lampOn} distance={2.6} color="#FFF3D6" />}
				<group position={[-0.62, 0.95, 0.35]}>
					<B s={[0.5, 0.04, 0.32]} c="#E8EBEF" />
					<B p={[-0.1, 0.04, 0]} s={[0.04, 0.02, 0.24]} c="#9AA3AF" />
					<B p={[0.05, 0.04, 0]} s={[0.04, 0.02, 0.24]} c="#9AA3AF" />
					<Cyl p={[0, -0.47, 0]} r={0.03} h={0.95} c="#C9CED8" />
				</group>
			</group>
			{/* back wall: clock, certificate */}
			<Clock p={[1.5, 2.55, -D + 0.08]} hours={clock} size={0.36} />
			<group position={[-1.6, 2.2, -D + 0.08]}>
				<B s={[0.9, 0.7, 0.04]} c={PAL.woodDark} />
				<B p={[0, 0, 0.025]} s={[0.78, 0.58, 0.02]} c={PAL.white} />
				{[-0.2, 0, 0.2].map((x) => (
					<B key={x} p={[x, -0.08, 0.04]} s={[0.12, 0.12, 0.02]} c={PAL.yellow} r={[0, 0, Math.PI / 4]} shadow={false} />
				))}
				<B p={[0, 0.14, 0.04]} s={[0.5, 0.05, 0.01]} c="#9AA3AF" shadow={false} />
			</group>
			<Plant p={[2.75, 0.12, -4.5]} s={0.9} />
			{/* light */}
			{lit > 0 && <pointLight position={[0, H - 0.4, -2.4]} intensity={7 * lit} distance={9} color={env === 'morning' ? '#FFFFFF' : '#FFE2C0'} />}
			{children}
		</group>
	);
};

// ---------- street ----------

export const StreetLamp: React.FC<{p: V3; on: boolean}> = ({p, on}) => (
	<group position={p}>
		<Cyl p={[0, 1.8, 0]} r={0.06} h={3.6} c="#2A2F3A" />
		<B p={[0, 3.62, 0.3]} s={[0.12, 0.08, 0.7]} c="#2A2F3A" />
		<B p={[0, 3.54, 0.6]} s={[0.36, 0.1, 0.24]} c="#F7E7C6" e="#FFE7B0" ei={on ? 1.2 : 0} />
		{on && <pointLight position={[0, 3.3, 0.6]} intensity={5} distance={7} color="#FFE2B0" />}
	</group>
);

export const OUR_X = 3.4;
/** world positions inside our clinic (front at FRONT_Z) */
export const OUR = {phone: [4.4, 1.3, -3.58] as V3, desk: [4.9, 0.16, -3.6] as V3, chair: [2.1, 0.16, -5.6] as V3, chairRot: Math.PI / 2.6};
export const OTHER_X = -3.6;
export const FRONT_Z = -1.9;

export const StreetSet: React.FC<{env: Env; our: Partial<ClinicProps>; other?: Partial<ClinicProps>; children?: React.ReactNode}> = ({env, our, other, children}) => (
	<group>
		<City env={env} />
		<Street env={env} />
		<Clinic p={[OTHER_X, 0.16, FRONT_Z]} label="مركز الأسنان" body={PAL.brick} tile="#C97A4E" inner={PAL.warm} env={env} lit={env === 'morning' ? 1 : 0.05} {...other} />
		<Clinic p={[OUR_X, 0.16, FRONT_Z]} label="عيادتك" body={PAL.teal} tile="#2FA9A0" inner={PAL.tealLight} env={env} {...our} />
		<StreetLamp p={[-0.1, 0.16, -0.2]} on={env === 'night'} />
		<StreetLamp p={[8.2, 0.16, -0.2]} on={env === 'night'} />
		<Plant p={[-7.4, 0.16, -0.5]} />
		<Plant p={[7.3, 0.16, -0.5]} />
		{children}
	</group>
);

// ---------- Sara's room (placed at x = HOME_X) ----------

export const HOME_X = 60;
export const SARA: Look = {top: '#D9A53A', pants: '#3B4660', hair: '#3A2A22', hairStyle: 'bun'};
export const DENTIST: Look = {top: PAL.white, pants: '#2F3A4C', hair: '#2E2420', hairStyle: 'short', beard: true, coat: true};

export const HomeSet: React.FC<{env: Env; lamp?: number; children?: React.ReactNode}> = ({env, lamp = 1, children}) => {
	const night = env === 'night';
	return (
		<group position={[HOME_X, 0, 0]}>
			<B p={[0, -0.05, 0]} s={[7, 0.1, 7]} c={night ? '#8C7A6A' : '#C9B49A'} />
			<B p={[0, 0.01, 0.6]} s={[2.6, 0.02, 1.8]} c={night ? '#6B4E5E' : '#B07A8C'} />
			<B p={[0, 1.6, -3]} s={[7, 3.2, 0.12]} c={night ? '#5E6F8C' : '#BFD0E6'} />
			<B p={[-3, 1.6, 0]} s={[0.12, 3.2, 7]} c={night ? '#6A7A96' : '#CAD8EA'} />
			{/* window with the sky outside */}
			<group position={[0.9, 1.9, -2.93]}>
				<B s={[1.5, 1.3, 0.06]} c={night ? '#16213A' : '#BFE0F7'} e={night ? '#22325A' : '#BFE0F7'} ei={night ? 0.4 : 0.6} />
				<B p={[0, 0, 0.05]} s={[0.07, 1.3, 0.05]} c={PAL.white} />
				<B p={[0, 0, 0.05]} s={[1.5, 0.07, 0.05]} c={PAL.white} />
				<B p={[0, 0.68, 0.05]} s={[1.62, 0.08, 0.08]} c={PAL.white} />
				<B p={[0, -0.68, 0.08]} s={[1.7, 0.08, 0.16]} c={PAL.white} />
				{night && <Facet p={[0.35, 0.3, 0.04]} r={0.13} c="#F5EBC8" detail={1} />}
			</group>
			{/* bed */}
			<group position={[-0.9, 0, -1.4]}>
				<B p={[0, 0.22, 0]} s={[2.0, 0.34, 2.6]} c={PAL.woodDark} />
				<B p={[0, 0.48, 0.05]} s={[1.9, 0.2, 2.45]} c={PAL.white} />
				<B p={[0, 0.62, 0.45]} s={[1.92, 0.1, 1.6]} c={night ? '#5874A8' : '#7C9AD0'} />
				<B p={[0, 0.72, -0.95]} s={[1.3, 0.16, 0.42]} c="#F2EEE6" />
				<B p={[0, 0.85, -1.28]} s={[2.0, 1.0, 0.12]} c={PAL.woodDark} />
			</group>
			{/* nightstand + lamp */}
			<group position={[0.55, 0, -2.4]}>
				<B p={[0, 0.3, 0]} s={[0.6, 0.6, 0.5]} c={PAL.wood} />
				<Cyl p={[0, 0.72, 0]} r={0.05} h={0.24} c="#E8E2D4" />
				<Cyl p={[0, 0.95, 0]} r={0.22} r2={0.13} h={0.26} c="#F3D9A8" e="#FFD9A0" ei={lamp * 0.9} />
				{lamp > 0 && <pointLight position={[0, 1.1, 0.2]} intensity={4 * lamp} distance={5} color="#FFCF90" />}
			</group>
			<Plant p={[-2.5, 0, 0.8]} />
			{children}
		</group>
	);
};

// ---------- chat screen (phone close-up) ----------

export type ChatState = {
	header: string; status: string;
	msgs: {out: boolean; text: string; time: string}[];
	chip?: string; buttons?: [string, string]; pressed?: boolean;
};

const wrap = (ctx: CanvasRenderingContext2D, s: string, maxW: number) => {
	const words = s.split(' ');
	const lines: string[] = [];
	let cur = '';
	for (const w of words) {
		const t = cur ? `${cur} ${w}` : w;
		if (ctx.measureText(t).width > maxW && cur) {
			lines.push(cur);
			cur = w;
		} else cur = t;
	}
	if (cur) lines.push(cur);
	return lines;
};

export const chatDraw = (c: ChatState): Draw => (ctx, w, h) => {
	ctx.fillStyle = '#EDE5DA';
	ctx.fillRect(0, 0, w, h);
	// header
	ctx.fillStyle = '#1D6F57';
	ctx.fillRect(0, 0, w, 190);
	ctx.fillStyle = '#2FA9A0';
	ctx.beginPath();
	ctx.arc(w - 110, 118, 52, 0, Math.PI * 2);
	ctx.fill();
	ctx.save();
	ctx.translate(w - 144, 84);
	ctx.scale(0.68, 0.68);
	ctx.fillStyle = '#FFFFFF';
	ctx.fill(toothPath());
	ctx.restore();
	text(ctx, c.header, w - 185, 100, 800, 46, '#FFFFFF');
	text(ctx, c.status, w - 185, 150, 500, 30, '#CDEFE3');
	// bubbles
	let y = 240;
	ctx.font = '700 40px LPCairo';
	for (const m of c.msgs) {
		ctx.font = '700 40px LPCairo';
		const lines = wrap(ctx, m.text, w * 0.62);
		const bw = Math.min(w * 0.74, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 70);
		const bh = lines.length * 54 + 62;
		const x = m.out ? 34 : w - 34 - bw;
		ctx.fillStyle = m.out ? '#D6F7CC' : '#FFFFFF';
		ctx.shadowColor = 'rgba(0,0,0,0.12)';
		ctx.shadowBlur = 6;
		ctx.shadowOffsetY = 3;
		rrect(ctx, x, y, bw, bh, 26);
		ctx.fill();
		ctx.shadowColor = 'transparent';
		lines.forEach((l, k) => text(ctx, l, x + bw - 35, y + 42 + k * 54, 700, 40, PAL.ink));
		text(ctx, m.time, x + 30, y + bh - 22, 500, 24, '#7A8590', 'left');
		y += bh + 26;
	}
	if (c.chip) {
		ctx.font = '800 44px LPCairo';
		const cw = ctx.measureText(c.chip).width + 120;
		const x = w - 34 - cw;
		ctx.fillStyle = '#3CD678';
		rrect(ctx, x, y, cw, 92, 46);
		ctx.fill();
		ctx.fillStyle = '#FFFFFF';
		ctx.beginPath();
		ctx.arc(x + cw - 50, y + 46, 18, 0, Math.PI * 2);
		ctx.lineWidth = 6;
		ctx.strokeStyle = '#FFFFFF';
		ctx.stroke();
		text(ctx, c.chip, x + cw - 86, y + 48, 800, 44, '#FFFFFF');
		y += 120;
	}
	if (c.buttons) {
		const bw = (w * 0.74 - 20) / 2;
		const x0 = w - 34 - w * 0.74;
		c.buttons.forEach((b, k) => {
			const x = x0 + (1 - k) * (bw + 20);
			const primary = k === 0;
			ctx.fillStyle = primary ? (c.pressed ? '#2BB863' : '#3CD678') : '#FFFFFF';
			rrect(ctx, x, y, bw, 96, 24);
			ctx.fill();
			if (!primary) {
				ctx.lineWidth = 4;
				ctx.strokeStyle = '#3CD678';
				ctx.stroke();
			}
			text(ctx, (primary && c.pressed ? '✓ ' : '') + b, x + bw / 2, y + 50, 800, 42, primary ? '#FFFFFF' : '#1D6F57', 'center');
		});
	}
	// input bar
	ctx.fillStyle = '#FFFFFF';
	rrect(ctx, 30, h - 120, w - 170, 86, 43);
	ctx.fill();
	text(ctx, 'اكتب رسالة', w - 200, h - 77, 500, 34, '#9AA3AF');
	ctx.fillStyle = '#1D6F57';
	ctx.beginPath();
	ctx.arc(w - 74, h - 77, 44, 0, Math.PI * 2);
	ctx.fill();
};

/** Big hand holding a phone, for close-ups. The screen is a chat (chatDraw). */
export const HandPhone: React.FC<{p: V3; r?: V3; chat?: ChatState; chatKey: string; thumb?: number; screen?: Draw}> = ({p, r = [0, 0, 0], chat, chatKey, thumb = 0, screen}) => {
	const map = useCanvasTexture(720, 1440, screen ?? chatDraw(chat!), chatKey);
	const skin = '#F2C9A0';
	return (
		<group position={p} rotation={r}>
			{/* phone body + screen */}
			<B s={[0.78, 1.52, 0.08]} c="#1C2028" />
			<Panel p={[0, 0, 0.042]} w={0.7} h={1.4} map={map} />
			{/* palm behind; three fingertips over the left edge; thumb resting on the right edge */}
			<B p={[0.0, -0.66, -0.15]} s={[0.8, 0.7, 0.2]} c={skin} r={[0.1, 0, 0]} />
			{[-0.34, -0.12, 0.1].map((y) => (
				<B key={y} p={[-0.41, y, 0.0]} s={[0.1, 0.15, 0.13]} c={skin} />
			))}
			<group position={[0.42, -0.7, 0.0]} rotation={[0, 0, 0.6 + thumb * 0.3]}>
				<B p={[0, 0.15, 0.07]} s={[0.11, 0.3, 0.1]} c={skin} />
			</group>
			{/* the screen lights the hand */}
			<pointLight position={[0, -0.2, 0.7]} intensity={1.6} distance={2.2} color="#F4FFF8" />
			<B p={[0.02, -1.25, -0.16]} s={[0.6, 0.6, 0.26]} c={PAL.white} />
		</group>
	);
};

export {Figure, ARMS, Phone};
