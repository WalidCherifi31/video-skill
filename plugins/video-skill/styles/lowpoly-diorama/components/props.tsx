// Story props built in the motion phase (style.md §6): unread badge, floating chat bubbles, door
// tag, clinic website screen, desk calendar with page flips, gift box, price signs, shatter shards.
import React from 'react';
import * as THREE from 'three';
import {B, Panel, PAL, V3} from './World';
import {Draw, rrect, text, toothPath, useCanvasTexture} from './tex';

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const back = (x: number) => {
	const c = 1.7;
	const u = clamp01(x) - 1;
	return 1 + (c + 1) * u * u * u + c * u * u;
};

/** Camera-facing label (sprite) from a canvas texture. */
const Sprite: React.FC<{p: V3; w: number; h: number; map: THREE.Texture; o?: number}> = ({p, w, h, map, o = 1}) => (
	<sprite position={p} scale={[w, h, 1]}>
		<spriteMaterial map={map} transparent opacity={o} toneMapped={false} depthWrite={false} />
	</sprite>
);

/** Red unread badge «1» over a phone; pulses after `at`. */
export const Badge: React.FC<{p: V3; t: number; at: number; n?: string}> = ({p, t, at, n = '١'}) => {
	const map = useCanvasTexture(128, 128, (ctx) => {
		ctx.fillStyle = '#E2524A';
		ctx.beginPath();
		ctx.arc(64, 64, 58, 0, Math.PI * 2);
		ctx.fill();
		ctx.lineWidth = 8;
		ctx.strokeStyle = '#FFFFFF';
		ctx.stroke();
		text(ctx, n, 64, 70, 900, 72, '#FFFFFF', 'center');
	}, `badge-${n}`);
	if (t < at) return null;
	const s = back((t - at) / 0.25) * (1 + 0.08 * Math.sin((t - at) * 7));
	return <Sprite p={p} w={0.18 * s} h={0.18 * s} map={map} />;
};

/** Floating chat bubble over a phone (white, optional green check), pops at `at`. */
export const Bubble3D: React.FC<{p: V3; t: number; at: number; until?: number; label: string; check?: boolean; w?: number}> = ({p, t, at, until, label, check, w = 1.5}) => {
	const map = useCanvasTexture(640, 200, (ctx, W, H) => {
		ctx.fillStyle = '#FFFFFF';
		rrect(ctx, 8, 8, W - 16, H - 52, 40);
		ctx.fill();
		ctx.beginPath();
		ctx.moveTo(W / 2 - 24, H - 46);
		ctx.lineTo(W / 2, H - 6);
		ctx.lineTo(W / 2 + 24, H - 46);
		ctx.fill();
		if (check) {
			ctx.fillStyle = PAL.green;
			ctx.beginPath();
			ctx.arc(70, (H - 44) / 2 + 4, 34, 0, Math.PI * 2);
			ctx.fill();
			text(ctx, '✓', 70, (H - 44) / 2 + 8, 900, 44, '#FFFFFF', 'center');
		}
		text(ctx, label, W - 46, (H - 44) / 2 + 6, 800, 50, PAL.ink);
	}, `bubble-${label}-${check}`);
	if (t < at || (until !== undefined && t > until + 0.15)) return null;
	const s = back((t - at) / 0.25);
	const o = until !== undefined ? 1 - clamp01((t - until) / 0.15) : 1;
	return <Sprite p={[p[0], p[1] + 0.06 * easeOut((t - at) / 0.3), p[2]]} w={w * s} h={(w * 200) / 640 * s} map={map} o={o} />;
};

/** «مسكر» tag hanging on a door; swings from `at`. */
export const DoorTag: React.FC<{p: V3; t: number; at: number; label?: string}> = ({p, t, at, label = 'مسكر'}) => {
	const map = useCanvasTexture(256, 128, (ctx, w, h) => {
		ctx.fillStyle = '#E2524A';
		rrect(ctx, 4, 4, w - 8, h - 8, 18);
		ctx.fill();
		text(ctx, label, w / 2, h / 2 + 4, 900, 62, '#FFFFFF', 'center');
	}, `tag-${label}`);
	if (t < at) return null;
	const u = t - at;
	const swing = 0.6 * Math.exp(-u * 2.2) * Math.cos(u * 9);
	return (
		<group position={p} rotation={[0, 0, swing]}>
			<B p={[0, -0.12, 0]} s={[0.01, 0.24, 0.01]} c={PAL.ink} shadow={false} />
			<Panel p={[0, -0.36, 0.01]} w={0.5} h={0.25} map={map} />
		</group>
	);
};

// ---------- clinic website (phone screen) ----------

export const SLOTS = ['٩:٠٠', '١٠:٠٠', '١١:٠٠', '٤:٠٠', '٥:٠٠', '٦:٠٠'];
export const siteDraw = (name: string, picked: number, booked: boolean): Draw => (ctx, w, h) => {
	ctx.fillStyle = '#F4F6F8';
	ctx.fillRect(0, 0, w, h);
	ctx.fillStyle = '#FFFFFF';
	ctx.fillRect(0, 0, w, 150);
	ctx.fillStyle = '#2FA9A0';
	rrect(ctx, w - 130, 40, 80, 80, 20);
	ctx.fill();
	ctx.save();
	ctx.translate(w - 118, 52);
	ctx.scale(0.56, 0.56);
	ctx.fillStyle = '#FFFFFF';
	ctx.fill(toothPath());
	ctx.restore();
	text(ctx, name, w - 150, 82, 900, 52, PAL.ink);
	const g = ctx.createLinearGradient(0, 180, w, 520);
	g.addColorStop(0, '#2FA9A0');
	g.addColorStop(1, '#1D5F66');
	ctx.fillStyle = g;
	rrect(ctx, 36, 180, w - 72, 340, 34);
	ctx.fill();
	text(ctx, 'ابتسامتك', w - 80, 400, 900, 56, '#FFFFFF');
	text(ctx, 'علينا', w - 80, 465, 900, 56, '#FFFFFF');
	text(ctx, 'احجز موعدك', w - 50, 600, 900, 48, PAL.ink);
	text(ctx, 'باچر · الأحد', w - 50, 660, 600, 32, '#6B7280');
	const cw = (w - 72 - 40) / 3;
	SLOTS.forEach((s, k) => {
		const col = k % 3;
		const row = Math.floor(k / 3);
		const x = w - 36 - (col + 1) * cw - col * 20;
		const y = 710 + row * 130;
		const on = k === picked;
		ctx.fillStyle = on ? PAL.green : '#FFFFFF';
		rrect(ctx, x, y, cw, 106, 24);
		ctx.fill();
		if (!on) {
			ctx.lineWidth = 3;
			ctx.strokeStyle = '#DDE2E8';
			ctx.stroke();
		}
		text(ctx, (on && booked ? '✓ ' : '') + s, x + cw / 2, y + 56, 800, 42, on ? '#FFFFFF' : PAL.ink, 'center');
	});
	if (booked) {
		ctx.fillStyle = '#D6F7CC';
		rrect(ctx, 36, 1010, w - 72, 130, 30);
		ctx.fill();
		text(ctx, 'تم الحجز ✓', w / 2, 1060, 900, 48, '#1D6F57', 'center');
		text(ctx, 'وصلك تأكيد على الواتساب', w / 2, 1112, 600, 30, '#1D6F57', 'center');
	} else {
		ctx.fillStyle = '#2FA9A0';
		rrect(ctx, 36, 1030, w - 72, 110, 30);
		ctx.fill();
		text(ctx, 'احجز', w / 2, 1088, 900, 48, '#FFFFFF', 'center');
	}
};

// ---------- desk calendar ----------

const pageDraw = (big: string, small: string, circle: boolean): Draw => (ctx, w, h) => {
	ctx.fillStyle = '#FFFFFF';
	ctx.fillRect(0, 0, w, h);
	ctx.fillStyle = '#E2524A';
	ctx.fillRect(0, 0, w, h * 0.22);
	text(ctx, small, w / 2, h * 0.115, 800, h * 0.12, '#FFFFFF', 'center');
	text(ctx, big, w / 2, h * 0.62, 900, h * 0.46, PAL.ink, 'center');
	if (circle) {
		ctx.lineWidth = 12;
		ctx.strokeStyle = PAL.coral;
		ctx.beginPath();
		ctx.ellipse(w / 2, h * 0.6, w * 0.36, h * 0.3, -0.08, 0, Math.PI * 2);
		ctx.stroke();
	}
};

const Page: React.FC<{big: string; small: string; circle?: boolean; flip: number}> = ({big, small, circle = false, flip}) => {
	const map = useCanvasTexture(320, 360, pageDraw(big, small, circle), `page-${big}-${small}-${circle}`);
	// pivot at the top edge; flip 0 = down (visible), 1 = thrown over the top
	return (
		<group position={[0, 0.36, 0.012]} rotation={[-Math.PI * clamp01(flip), 0, 0]}>
			<mesh position={[0, -0.18, 0]}>
				<planeGeometry args={[0.32, 0.36]} />
				<meshBasicMaterial map={map} side={THREE.DoubleSide} toneMapped={false} />
			</mesh>
		</group>
	);
};

/** Calendar pages in order; page k flips away at flips[k]. Pages after the last flip stay. */
export const DeskCalendar: React.FC<{p: V3; r?: V3; t: number; pages: {big: string; small: string; circle?: boolean}[]; flips: number[]}> = ({p, r = [0, 0, 0], t, pages, flips}) => (
	<group position={p} rotation={r}>
		<B p={[0, 0.17, -0.03]} s={[0.36, 0.38, 0.05]} c={PAL.ink} />
		<B p={[0, 0.37, 0.0]} s={[0.3, 0.03, 0.03]} c="#9AA3AF" />
		{pages
			.map((pg, k) => ({pg, k, f: flips[k] === undefined ? 0 : clamp01((t - flips[k]) / 0.18)}))
			.filter(({f}) => f < 1)
			.slice(0, 2)
			.reverse()
			.map(({pg, k, f}, j) => (
				<group key={k} position={[0, 0, j * 0.004]}>
					<Page big={pg.big} small={pg.small} circle={pg.circle} flip={f * 0.95} />
				</group>
			))}
	</group>
);

/** Gift box with a ribbon; slides in from the side over 0.35 s from `at`. */
export const GiftBox: React.FC<{p: V3; t: number; at: number; color?: string}> = ({p, t, at, color = '#2FA9A0'}) => {
	if (t < at) return null;
	const u = easeOut((t - at) / 0.35);
	return (
		<group position={[p[0] - (1 - u) * 1.2, p[1], p[2]]} rotation={[0, (1 - u) * 0.8, 0]}>
			<B p={[0, 0.14, 0]} s={[0.34, 0.28, 0.34]} c={color} />
			<B p={[0, 0.3, 0]} s={[0.38, 0.06, 0.38]} c={color} />
			<B p={[0, 0.17, 0]} s={[0.06, 0.34, 0.385]} c={PAL.yellow} />
			<B p={[0, 0.17, 0]} s={[0.385, 0.34, 0.06]} c={PAL.yellow} />
			<B p={[-0.05, 0.36, 0]} s={[0.1, 0.06, 0.06]} c={PAL.yellow} r={[0, 0, 0.6]} />
			<B p={[0.05, 0.36, 0]} s={[0.1, 0.06, 0.06]} c={PAL.yellow} r={[0, 0, -0.6]} />
		</group>
	);
};

// ---------- price signs + shatter ----------

const priceDraw = (price: string, unit: string, color: string, old: boolean): Draw => (ctx, w, h) => {
	ctx.fillStyle = '#FFFFFF';
	rrect(ctx, 0, 0, w, h, 34);
	ctx.fill();
	ctx.lineWidth = 12;
	ctx.strokeStyle = color;
	rrect(ctx, 6, 6, w - 12, h - 12, 30);
	ctx.stroke();
	text(ctx, price, w / 2 + 40, h * 0.52, 900, h * 0.5, color, 'center');
	text(ctx, unit, w * 0.17, h * 0.58, 800, h * 0.2, color, 'center');
	if (old) {
		ctx.lineWidth = 16;
		ctx.strokeStyle = color;
		ctx.beginPath();
		ctx.moveTo(w * 0.12, h * 0.75);
		ctx.lineTo(w * 0.88, h * 0.3);
		ctx.stroke();
	}
};

/** Standing price sign; rises from the desk over 0.3 s from `riseAt`. */
export const PriceSign: React.FC<{p: V3; price: string; color: string; old?: boolean; t: number; riseAt?: number; hideAt?: number; w?: number}> = ({p, price, color, old = false, t, riseAt = -1, hideAt, w = 0.8}) => {
	const map = useCanvasTexture(640, 300, priceDraw(price, 'د.ك', color, old), `price-${price}-${old}`);
	if (t < riseAt || (hideAt !== undefined && t >= hideAt)) return null;
	const u = riseAt < 0 ? 1 : back((t - riseAt) / 0.3);
	const h = (w * 300) / 640;
	return (
		<group position={[p[0], p[1] + (u - 1) * h, p[2]]} scale={[1, Math.max(0.01, u), 1]}>
			<B p={[0, h / 2 + 0.04, -0.02]} s={[w + 0.04, h + 0.04, 0.03]} c={color} />
			<Panel p={[0, h / 2 + 0.04, 0.0]} w={w} h={h} map={map} />
			<B p={[0, 0.02, -0.06]} s={[w * 0.5, 0.04, 0.12]} c={PAL.ink} />
		</group>
	);
};

/** Shards burst from `p` at `at` and fall (≈ 0.9 s). Deterministic. */
export const Shards: React.FC<{p: V3; t: number; at: number; color: string; n?: number; size?: number}> = ({p, t, at, color, n = 22, size = 0.8}) => {
	if (t < at || t > at + 1.1) return null;
	const u = t - at;
	let seed = 11;
	const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
	return (
		<group position={p}>
			{Array.from({length: n}, (_, k) => {
				const x0 = (rnd() - 0.5) * size;
				const y0 = rnd() * size * 0.45;
				const vx = x0 * 3 + (rnd() - 0.5) * 1.2;
				const vy = 0.8 + rnd() * 1.6;
				const vz = 0.6 + rnd() * 1.4;
				const s = 0.04 + rnd() * 0.07;
				const spin = (rnd() - 0.5) * 18;
				return (
					<mesh key={k} position={[x0 + vx * u, y0 + vy * u - 4.9 * u * u, vz * u]} rotation={[spin * u, spin * 0.7 * u, spin * 0.4 * u]} scale={1 - Math.max(0, (u - 0.7) / 0.4)}>
						<tetrahedronGeometry args={[s, 0]} />
						<meshStandardMaterial color={k % 3 ? color : '#FFFFFF'} flatShading />
					</mesh>
				);
			})}
		</group>
	);
};
