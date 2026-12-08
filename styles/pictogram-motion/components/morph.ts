// Shape-morph continuity (style.md §8, since 0.7.0): no cuts between scenes.
// At every scene change one shape carries the eye from the old illustration to the new one:
//   1. the old pictogram collapses into its HANDOVER shape (the shape stays, the rest shrinks into it);
//   2. that shape (the "carrier") morphs: position, size, corner radius and colour;
//   3. it lands exactly on the new pictogram's ENTRY shape, and the new pictogram grows out of it.
// Handover / entry shapes are written by hand per pictogram (never measured from the DOM:
// Remotion renders frames in parallel). A scene can override them in the film data (`card.morph`).
import {Theme, mix} from './tokens';
import {easeInOutExpo, easeOutExpo} from './Type';

/** A rounded rectangle in the pictogram's 600×600 box; a disc is w = h = 2r. c = theme role. */
export type Anchor = {x: number; y: number; w: number; h: number; r: number; c: 'type' | 'gore' | 'accent' | 'paper' | 'sun' | 'disc'};
/** `quick`: this scene's first action comes early (< 0.5 s), so its morph grows in by 0.22 s. */
export type MorphSpec = {in?: Anchor; out?: Anchor; quick?: boolean};

const disc = (cx: number, cy: number, r: number, c: Anchor['c'] = 'type'): Anchor => ({x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, r, c});

/** Default when a pictogram has no entry yet: a disc at the centre. */
export const DEFAULT_ANCHOR: Anchor = disc(300, 300, 90);

/** Megaphone handle at (x, y, s) (see pictograms/more.tsx Megaphone). */
const megaHandle = (x: number, y: number, s: number, c: Anchor['c'] = 'type'): Anchor => ({x: x + 50 * s, y: y - 46 * s, w: 70 * s, h: 92 * s, r: 20 * s, c});
/** Figure torso at (x, y, s) (see pictograms/more.tsx Figure). */
const torso = (x: number, y: number, s: number, c: Anchor['c'] = 'type'): Anchor => ({x: x - 29 * s, y: y - 19 * s, w: 58 * s, h: 168 * s, r: 29 * s, c});
const PHONE: Anchor = {x: 150, y: 110, w: 250, h: 450, r: 54, c: 'type'};
const CAL: Anchor = {x: 70, y: 120, w: 460, h: 420, r: 52, c: 'type'};
const SEAT: Anchor = {x: 165, y: 369, w: 290, h: 70, r: 35, c: 'type'};

/**
 * Per pictogram: `in` = the shape it grows from (drawn from its first frame), `out` = the shape it
 * collapses into (drawn at its last frame). Pairs chosen in the storyboard ("Shape morphs").
 */
export const HANDOVER: Record<string, MorphSpec> = {
	calendar: {in: CAL, out: CAL},
	megaphoneCrossed: {in: megaHandle(310, 300, 1.5), out: megaHandle(310, 300, 1.5)},
	calendarNoShow: {in: CAL, out: disc(300, 346, 29, 'gore')}, // the knocked-out slot
	dentalChair: {in: SEAT, out: SEAT}, // the seat
	coinsLost: {in: {x: 80, y: 120, w: 360, h: 230, r: 44, c: 'type'}, out: {x: 80, y: 120, w: 360, h: 230, r: 44, c: 'type'}}, // the wallet
	thoughtCrossed: {in: disc(130, 470, 52), out: {x: 150, y: 60, w: 400, h: 290, r: 145, c: 'disc'}}, // the thinker's head → the bubble
	adsCrowd: {in: megaHandle(300, 190, 0.42), out: torso(300, 470, 0.42)}, // one megaphone → one walker
	crowdCheck: {in: torso(253, 360, 0.56), out: torso(348, 360, 0.56)},
	bellReminder: {in: torso(300, 290, 1.15), out: {x: 258, y: 48, w: 84, h: 96, r: 42, c: 'gore'}}, // the patient → the bell
	secret: {in: {x: 220, y: 90, w: 340, h: 250, r: 125, c: 'disc'}, out: {x: 220, y: 90, w: 340, h: 250, r: 125, c: 'disc'}}, // the bubble
	browserLogo: {in: {x: 50, y: 90, w: 500, h: 430, r: 36, c: 'type'}, out: {x: 50, y: 90, w: 500, h: 430, r: 36, c: 'type'}},
	tapPhone: {in: PHONE, out: PHONE},
	phoneReminder: {in: PHONE, out: {x: 330, y: 70, w: 240, h: 150, r: 75, c: 'gore'}}, // the phone → the reminder bubble
	receptionNoCall: {in: {x: 355, y: 350, w: 150, h: 64, r: 20, c: 'type'}, out: {x: 60, y: 430, w: 480, h: 140, r: 14, c: 'gore'}}, // desk phone → counter
	chairArrive: {in: SEAT, out: SEAT},
	calendarGaps: {in: CAL, out: CAL},
	browserSlots: {in: {x: 50, y: 80, w: 500, h: 450, r: 36, c: 'type'}, out: {x: 50, y: 80, w: 500, h: 450, r: 36, c: 'type'}}, // the window frame
	newBooking: {in: {x: 330, y: 180, w: 230, h: 330, r: 30, c: 'type'}, out: disc(500, 345, 30, 'accent')}, // the slot board → the slot just filled
	midnightBooking: {in: disc(360, 300, 24, 'type'), out: disc(360, 300, 24, 'type')}, // the clock hub
	phoneRest: {in: {x: 116, y: 36, w: 368, h: 336, r: 42, c: 'gore'}, out: {x: 116, y: 36, w: 368, h: 336, r: 42, c: 'gore'}}, // the calendar
	priceDrop: {in: {x: 291, y: 196, w: 18, h: 81, r: 9, c: 'type'}, out: {x: 150, y: 120, w: 300, h: 20, r: 10, c: 'accent'}}, // the arrow → the strike
	commentKeyword: {in: {x: 60, y: 150, w: 480, h: 230, r: 115, c: 'accent'}, out: {x: 60, y: 150, w: 480, h: 230, r: 115, c: 'accent'}},
	messageDocs: {in: {x: 120, y: 110, w: 220, h: 180, r: 36, c: 'gore'}, out: {...PHONE, x: 260}}, // the message → the phone
	shareOut: {in: {x: 190, y: 190, w: 220, h: 220, r: 34, c: 'accent'}, out: {x: 190, y: 190, w: 220, h: 220, r: 34, c: 'accent'}}, // the logo tile
};

export const anchorsFor = (pictogram: string | undefined, override?: MorphSpec) => {
	const base = (pictogram && HANDOVER[pictogram]) || {};
	return {in: override?.in ?? base.in ?? DEFAULT_ANCHOR, out: override?.out ?? base.out ?? DEFAULT_ANCHOR, quick: override?.quick ?? base.quick ?? false};
};

export const roleColor = (theme: Theme, c: Anchor['c']) => theme[c];

/** Timing of one morph around the scene change T (seconds, relative to T). */
export const MORPH = {
	collapse: [-0.3, -0.08] as const, // old pictogram shrinks into its handover shape
	travel: [-0.15, 0.22] as const, // the carrier changes shape / place / colour
	grow: [0.1, 0.45] as const, // new pictogram grows out of its entry shape
};
/** Quick variant: the new scene's first action comes within 0.5 s of the change. */
export const MORPH_QUICK = {
	collapse: [-0.3, -0.08] as const,
	travel: [-0.2, 0.06] as const,
	grow: [0.0, 0.22] as const,
};
export const MORPH_WINDOW = {pre: -MORPH.collapse[0], post: MORPH.grow[1]};
const timing = (quick?: boolean) => (quick ? MORPH_QUICK : MORPH);

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const easeInExpo = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, 10 * x - 10));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Old pictogram scale (1 → 0) at time `rel` = time − T of the NEXT scene change. */
export const collapseScale = (rel: number) => 1 - easeInExpo(c01((rel - MORPH.collapse[0]) / (MORPH.collapse[1] - MORPH.collapse[0])));
// (collapse timing is the same in both variants)
/** New pictogram scale (0 → 1) at time `rel` = time − T of ITS scene change. */
export const growScale = (rel: number, quick?: boolean) => {
	const g = timing(quick).grow;
	return easeOutExpo(c01((rel - g[0]) / (g[1] - g[0])));
};

export type Carrier = {x: number; y: number; w: number; h: number; r: number; color: string};

/** The carrier at time `rel` (= time − T), between anchor A (old scene) and B (new scene). */
export const carrierAt = (rel: number, A: Anchor, colorA: string, B: Anchor, colorB: string, quick?: boolean): Carrier | null => {
	const m = timing(quick);
	if (rel < m.collapse[0] || rel > m.grow[1]) return null;
	const k = easeInOutExpo(c01((rel - m.travel[0]) / (m.travel[1] - m.travel[0])));
	// saturated hue → hue: a straight RGB mix goes muddy; switch while the shape is in flight,
	// with a short blend around the middle
	const ck = c01((k - 0.42) / 0.16);
	return {
		x: lerp(A.x, B.x, k),
		y: lerp(A.y, B.y, k),
		w: lerp(A.w, B.w, k),
		h: lerp(A.h, B.h, k),
		r: lerp(A.r, B.r, k),
		color: colorA === colorB ? colorA : mix(colorA, colorB, ck),
	};
};
