// Sound RULES of the style (style.md §11). The style owns no sound files: every video
// picks its own SFX per scene from the Soundza MCP and keeps them in `videos/<slug>/sfx/`.
//
// The style decides WHEN a sound may happen and under which ROLE:
//   - every cut: role 'cut.<kind>' (grid reveals share 'cut.grid'); the chapter flash adds 'cut.flash.in';
//   - every pictogram action: the roles listed in ACTIONS, timed from the card's params;
//   - title effects (count-up, strike) when a film still uses titles.
// The video decides WHAT plays: `film.sound` maps roles to sounds for the whole film and
// `card.sfx` maps roles to sounds for one scene (scene first, then film). A role with no
// sound stays silent.
import {random} from 'remotion';
import type {FilmData} from './Film';
import type {TitleLine} from './Card';
import {TransitionKind} from './transitions';
import {easeOutExpo} from './Type';

/** One sound as the video supplies it. peak = seconds to the file's loudest moment (tools/sfx_peaks.py). */
export type Sfx = {src: string; peak: number; gain: number; maxDur?: number};
/** A role may hold several sounds: successive uses rotate through them (no obvious loop). */
export type SoundBook = Partial<Record<string, Sfx | Sfx[]>>;

type Event = {role: string; hit: number; gain?: number};
export type Cue = {sfx: Sfx; hit: number; gain: number; role: string};

/**
 * Where each cut's sound hits, relative to the cut T. Grid reveals ease out (fastest at the
 * start of the window); push/whip ease in-out (fastest mid-window). Whooshes are biased a few
 * frames early, into the pause before the word, so they never mask its first consonant.
 */
const cutEvents = (kind: TransitionKind, T: number): Event[] => {
	switch (kind) {
		case 'rows':
		case 'columns':
		case 'quarters':
			return [{role: 'cut.grid', hit: T - 0.1}];
		case 'push':
			return [{role: 'cut.push', hit: T - 0.04}];
		case 'whip':
			return [{role: 'cut.whip', hit: T - 0.03}];
		case 'morph':
			return [{role: 'cut.morph', hit: T - 0.05}];
		case 'flash':
			return [{role: 'cut.flash.in', hit: T - 0.12}, {role: 'cut.flash', hit: T}];
		default:
			return [];
	}
};

const num = (p: Record<string, unknown> | undefined, k: string, d: number) => (typeof p?.[k] === 'number' ? (p[k] as number) : d);

/**
 * Action events per pictogram (seconds after the card's cut = the pictogram clock).
 * Defaults mirror the pictograms' own. The role names are the vocabulary a video's
 * sound book fills; pictograms not listed here make no action sound.
 */
export const ACTIONS: Record<string, (p: Record<string, unknown> | undefined) => Event[]> = {
	calendar: (p) => [{role: 'fill', hit: 0.35}, {role: 'fill.done', hit: num(p, 'fillEnd', 1.4)}],
	megaphoneCrossed: (p) => [{role: 'slash', hit: num(p, 'slashAt', 1.2) + 0.04}],
	calendarNoShow: (p) => [{role: 'book', hit: 0.4}, {role: 'x', hit: num(p, 'xAt', 1.5) + 0.08}],
	dentalChair: () => [],
	coinDrop: () => [{role: 'coins', hit: 0.35}],
	coinsLost: (p) => [{role: 'coins', hit: num(p, 'lossAt', 0.25) + 0.3}],
	thoughtCrossed: (p) => [{role: 'pop', hit: 0.3}, {role: 'x', hit: num(p, 'crossAt', 1.0) + 0.06}],
	megaphonesMultiply: (p) => Array.from({length: 9}, (_, i) => ({role: 'pop', hit: num(p, 'multiplyAt', 3.6) + i * 0.09 + 0.1, gain: 0.6})),
	adsCrowd: (p) => [
		...Array.from({length: 8}, (_, i) => ({role: 'pop', hit: num(p, 'multiplyAt', 1.2) + i * 0.07 + 0.1, gain: 0.6})),
		{role: 'crowd', hit: num(p, 'crowdAt', 3.1)},
	],
	crowdCheck: (p) => [{role: 'check', hit: num(p, 'checkAt', 1.4) + 0.05}],
	bellReminder: (p) => [{role: 'bell', hit: num(p, 'ringAt', 3.0)}],
	secret: (p) => [{role: 'lock', hit: num(p, 'lockAt', 0.9) + 0.1}],
	browserLogo: () => [{role: 'reveal', hit: 0.4}],
	tapPhone: (p) => [{role: 'tap', hit: num(p, 'tapAt', 1.4)}],
	phoneReminder: (p) => [{role: 'bubble', hit: num(p, 'bubbleAt', 0.85)}],
	receptionNoCall: (p) => [{role: 'ring', hit: 0.2}, {role: 'slash', hit: num(p, 'slashAt', 1.8) + 0.04}],
	chairArrive: (p) => [{role: 'bell', hit: num(p, 'ringAt', 0.5)}, {role: 'sit', hit: num(p, 'sitAt', 1.3)}],
	chairFilled: () => [{role: 'sit', hit: 0.5}],
	calendarGaps: (p) => [{role: 'glow', hit: num(p, 'glowAt', 3.7)}],
	browserSlots: (p) => [{role: 'glow', hit: num(p, 'glowAt', 0.8)}],
	newBooking: (p) => [{role: 'tap', hit: num(p, 'fillAt', 0.9)}],
	midnightBooking: () => [{role: 'tap', hit: 0.8}],
	phoneRest: () => [{role: 'fill', hit: 0.2}],
	priceDrop: (p) => countEvents(num(p, 'to', 750), num(p, 'countT0', 1.0), num(p, 'countT1', 2.3)).concat({role: 'strike', hit: num(p, 'strikeT', 3.4)}),
	commentKeyword: (p) => {
		const word = (p?.word as string) ?? 'مواعيد';
		const at = num(p, 'typeAt', 0.3);
		return Array.from(word, (_, i) => ({role: 'key', hit: at + ((i + 0.5) / word.length) * 0.7}));
	},
	messageDocs: (p) => [{role: 'send', hit: num(p, 'arriveAt', 0.5) - 0.2}, {role: 'check', hit: num(p, 'arriveAt', 0.5) + 0.15}],
	shareOut: (p) => [
		...[0, 1, 2].map((i) => ({role: 'share', hit: num(p, 'shareAt', 0.3) + i * 0.15 + 0.1})),
		...[0, 1, 2].map((i) => ({role: 'pop', hit: num(p, 'clinicsAt', 1.4) + i * 0.1 + 0.1, gain: 0.8})),
	],
	iconWall: () =>
		[0, 1, 2, 3, 5, 6, 7, 8].map((i) => ({role: 'pop', hit: 0.4 + random(`wall-${i}`) * 0.3 + 0.05, gain: 0.7})),
};

/** A count-up ticks every 1/15 of the value and lands with its own role. */
function countEvents(to: number, t0: number, t1: number): Event[] {
	const out: Event[] = [];
	const step = Math.max(1, Math.round(to / 15));
	let last = 0;
	let lastHit = -1;
	for (let s = t0; s < t1; s += 1 / 60) {
		const v = Math.round(to * easeOutExpo((s - t0) / (t1 - t0)));
		if (Math.floor(v / step) > Math.floor(last / step) && v < to && s - lastHit >= 0.05) {
			out.push({role: 'count.tick', hit: s});
			lastHit = s;
		}
		last = v;
	}
	out.push({role: 'count.land', hit: t1});
	return out;
}

const titleEvents = (lines: TitleLine[]): Event[] =>
	lines.flatMap((l) => {
		if (typeof l === 'string') return [];
		const out: Event[] = [];
		if (l.countTo) out.push(...countEvents(l.countTo.to, l.countTo.t0, l.countTo.t1));
		if (l.strike) out.push({role: 'strike', hit: l.strike.t});
		return out;
	});

/** Every cue of the film in absolute seconds, sounds resolved scene-first. */
export const planCues = (film: FilmData, kinds: TransitionKind[]): Cue[] => {
	const uses: Record<string, number> = {};
	const pick = (role: string, book?: SoundBook): Sfx | undefined => {
		const v = book?.[role];
		if (!v) return undefined;
		if (!Array.isArray(v)) return v;
		const n = (uses[role] = (uses[role] ?? -1) + 1);
		return v[n % v.length];
	};
	const cues: Cue[] = [];
	film.cards.forEach((card, i) => {
		const T = card.start;
		const events: Event[] = [
			...cutEvents(kinds[i], T),
			...(card.pictogram ? ACTIONS[card.pictogram.name]?.(card.pictogram.params) ?? [] : []).map((e) => ({...e, hit: T + e.hit})),
			...titleEvents(card.title).map((e) => ({...e, hit: T + e.hit})),
		];
		for (const e of events) {
			const sfx = pick(e.role, card.sfx) ?? pick(e.role, film.sound);
			if (sfx) cues.push({sfx, hit: e.hit, gain: sfx.gain * (e.gain ?? 1), role: e.role});
		}
	});
	return cues.sort((a, b) => a.hit - b.hit);
};
