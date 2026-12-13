// 2D layer over the world (style.md §5, §6): word caption, label pills, verdict badges, drawn arrows, cut flash.
// Sizes are px at 1080 × 1920. Anchors are world points projected with the shot's camera.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import * as THREE from 'three';
import {FACE} from './fonts';
import type {V3} from './World';

export const INK = '#1F140B';
export const UI = {yellow: '#F9D839', white: '#FFFFFF', ice: '#CFE6F7', blue: '#3E7FE0', heat: '#EE7A3A', air: '#D3ECF8', ok: '#3DBD58', no: '#D8392E'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Cam = {pos: V3; look: V3; fov: number};
export const threeCamera = (c: Cam, w: number, h: number) => {
	const k = new THREE.PerspectiveCamera(c.fov, w / h, 0.1, 200);
	k.position.set(...c.pos); k.lookAt(...c.look); k.updateMatrixWorld();
	return k;
};
export const projector = (c: Cam, w: number, h: number) => {
	const k = threeCamera(c, w, h);
	return (p: V3): [number, number] => {
		const v = new THREE.Vector3(...p).project(k);
		return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h];
	};
};

/** One spoken word, swapped hard on its onset; it lands 1.11 → 1 over 5 frames. */
export const WordCaption: React.FC<{words: {text: string; at: number}[]; frame: number; y?: number; size?: number}> = ({words, frame, y = 1408, size = 74}) => {
	const w = [...words].reverse().find((x) => frame >= x.at);
	if (!w) return null;
	const s = interpolate(frame - w.at, [0, 5], [1.11, 1], {...clamp, easing: Easing.out(Easing.quad)});
	// SVG text: its stroke has round joins; CSS text-stroke leaves spikes on Arabic letters.
	return (
		<svg width="100%" height={size * 3} style={{position: 'absolute', left: 0, top: y - size * 1.5, overflow: 'visible', transform: `scale(${s})`, filter: 'drop-shadow(0 5px 3px rgba(0,0,0,.35))'}}>
			<text x="50%" y={size * 1.5} dy="0.3em" textAnchor="middle" direction="rtl" fontFamily={FACE} fontWeight={900} fontSize={size} fill="#fff" stroke={INK} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke">
				{w.text}
			</text>
		</svg>
	);
};

/** Label pill centred on a screen point: fades and grows 0.92 → 1 over 6 frames on the noun. */
export const Tag: React.FC<{at: [number, number]; text: string; frame: number; from: number; tone?: 'yellow' | 'white' | 'ice'; size?: number}> = ({at, text, frame, from, tone = 'yellow', size = 46}) => {
	if (frame < from) return null;
	const k = interpolate(frame - from, [0, 6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	return (
		<div style={{position: 'absolute', left: at[0], top: at[1], transform: `translate(-50%,-50%) scale(${0.92 + 0.08 * k})`, opacity: k, direction: 'rtl', whiteSpace: 'nowrap', fontFamily: FACE, fontWeight: 800, fontSize: size, lineHeight: 1, color: INK, background: UI[tone], border: `5px solid ${INK}`, borderRadius: 99, padding: `${size * 0.2}px ${size * 0.5}px ${size * 0.26}px`}}>
			{text}
		</div>
	);
};

/** Verdict badge: ✓ the fix holds, ✗ it fails. Pops 0.2 → 1 over 5 frames. */
export const Badge: React.FC<{at: [number, number]; kind: 'ok' | 'no'; frame: number; from: number; size?: number}> = ({at, kind, frame, from, size = 124}) => {
	if (frame < from) return null;
	const s = interpolate(frame - from, [0, 3, 5], [0.2, 1.06, 1], clamp);
	const d = kind === 'ok' ? 'M29 52 L45 67 L73 34' : 'M34 34 L67 67 M67 34 L34 67';
	return (
		<svg viewBox="0 0 100 100" style={{position: 'absolute', left: at[0] - size / 2, top: at[1] - size / 2, width: size, height: size, transform: `scale(${s})`}}>
			<circle cx={50} cy={50} r={45} fill="#fff" stroke={INK} strokeWidth={5} />
			<path d={d} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="square" />
			<path d={d} fill="none" stroke={UI[kind]} strokeWidth={10} strokeLinecap="square" />
		</svg>
	);
};

/** Curved arrow that draws itself on over 12 frames (colour = what flows, style.md §3). */
export const Arrow: React.FC<{from: [number, number]; to: [number, number]; bend?: number; color?: string; frame: number; at: number; w: number; h: number}> = ({from, to, bend = 0, color = UI.yellow, frame, at, w, h}) => {
	if (frame < at) return null;
	const k = interpolate(frame - at, [0, 12], [0.06, 1], {...clamp, easing: Easing.out(Easing.cubic)});
	const dx = to[0] - from[0], dy = to[1] - from[1];
	const c: [number, number] = [(from[0] + to[0]) / 2 - dy * bend, (from[1] + to[1]) / 2 + dx * bend];
	const q = (t: number): [number, number] => [0, 1].map((i) => (1 - t) ** 2 * from[i] + 2 * t * (1 - t) * c[i] + t * t * to[i]) as [number, number];
	const pts = Array.from({length: 25}, (_, i) => q((i / 24) * k));
	const [tip, pre] = [pts[24], pts[21]];
	const a = (Math.atan2(tip[1] - pre[1], tip[0] - pre[0]) * 180) / Math.PI;
	const d = 'M' + pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L');
	return (
		<svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
			<path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
			<path d="M-4 -24 L34 0 L-4 24 Z" transform={`translate(${tip}) rotate(${a})`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
			<path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" />
		</svg>
	);
};

/** Soft white flash on a beat cut: 27, 19, 11, 3 % white on the new shot's first four frames. */
export const Flash: React.FC<{frame: number; cuts: number[]}> = ({frame, cuts}) => {
	const c = cuts.find((x) => frame >= x && frame < x + 4);
	return c === undefined ? null : <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.27 - 0.08 * (frame - c)}} />;
};

/** Big single glyph (? or !) over a head or a thing: pops like a badge. */
export const Glyph: React.FC<{at: [number, number]; ch: string; frame: number; from: number; size?: number}> = ({at, ch, frame, from, size = 150}) => {
	if (frame < from) return null;
	const s = interpolate(frame - from, [0, 3, 5], [0.2, 1.08, 1], clamp);
	return (
		<svg width={size} height={size * 1.3} style={{position: 'absolute', left: at[0] - size / 2, top: at[1] - size * 0.65, overflow: 'visible', transform: `scale(${s})`}}>
			<text x="50%" y="50%" dy="0.33em" textAnchor="middle" fontFamily={FACE} fontWeight={900} fontSize={size} fill={UI.yellow} stroke={INK} strokeWidth={18} strokeLinejoin="round" paintOrder="stroke">{ch}</text>
		</svg>
	);
};

/** Time left as a ring: `left` 1 → 0. Turns red under a third. */
export const TimeRing: React.FC<{at: [number, number]; left: number; size?: number; frame: number; from: number}> = ({at, left, size = 150, frame, from}) => {
	if (frame < from) return null;
	const s = interpolate(frame - from, [0, 3, 5], [0.2, 1.05, 1], clamp);
	const c = 2 * Math.PI * 34;
	return (
		<svg viewBox="0 0 100 100" style={{position: 'absolute', left: at[0] - size / 2, top: at[1] - size / 2, width: size, height: size, transform: `scale(${s})`}}>
			<circle cx={50} cy={50} r={45} fill="#fff" stroke={INK} strokeWidth={5} />
			<circle cx={50} cy={50} r={34} fill="none" stroke="#E6E2D8" strokeWidth={12} />
			<circle cx={50} cy={50} r={34} fill="none" stroke={left < 0.34 ? UI.no : UI.blue} strokeWidth={12} strokeDasharray={`${c * left} ${c}`} transform="rotate(-90 50 50)" />
			<path d="M50 34 V51 L60 57" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
};
