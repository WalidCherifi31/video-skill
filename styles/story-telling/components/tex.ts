// Canvas textures for text and UI inside the 3D world (style.md §6: signs, calendars, cards, screens).
// Drawn once per (key) after the fonts are loaded (fonts.ts), with Arabic shaping by the browser.
import {useMemo} from 'react';
import * as THREE from 'three';
import {FACE} from './fonts';

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

export const useCanvasTexture = (w: number, h: number, draw: Draw, key: string) =>
	useMemo(() => {
		const c = document.createElement('canvas');
		c.width = w;
		c.height = h;
		const ctx = c.getContext('2d')!;
		draw(ctx, w, h);
		const t = new THREE.CanvasTexture(c);
		t.colorSpace = THREE.SRGBColorSpace;
		t.anisotropy = 8;
		t.needsUpdate = true;
		return t;
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [w, h, key]);

/** Tooth outline in a 100 × 100 box (clinic signs, chat avatar, site logo). */
export const toothPath = () =>
	new Path2D('M30 12 C18 12 10 22 10 36 C10 52 18 60 22 74 C25 86 28 94 34 94 C41 94 41 76 50 76 C59 76 59 94 66 94 C72 94 75 86 78 74 C82 60 90 52 90 36 C90 22 82 12 70 12 C62 12 57 17 50 17 C43 17 38 12 30 12 Z');

export const font = (weight: number, px: number) => `${weight} ${px}px ${FACE}`;

export const rrect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
};

/** RTL text, right-aligned at x (or centred when align = 'center'). */
export const text = (
	ctx: CanvasRenderingContext2D, s: string, x: number, y: number, weight: number, px: number, color: string, align: CanvasTextAlign = 'right',
) => {
	ctx.direction = 'rtl';
	ctx.textAlign = align;
	ctx.textBaseline = 'middle';
	ctx.font = font(weight, px);
	ctx.fillStyle = color;
	ctx.fillText(s, x, y);
};
