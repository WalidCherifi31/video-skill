// Dental booking promo in the Kinetic Editorial style (storyboard.md in this folder).
// Same VO and word track as the pictogram pilot (timing/captions.json, copied).
// Motion phase: every scene designed (type roles per word, hero object acting on its word).
// r(a, b) = onset of word b, in seconds after word a (the scene's first word).
import type {KFilm, KScene} from '../../styles/kinetic-editorial/components/KineticFilm';
import type {Line, Token} from '../../styles/kinetic-editorial/components/Kinetic';
import {C} from '../../styles/kinetic-editorial/components/tokens';
import {DentalNMark} from '../../brands/dental-n/Logo';
import vo from '../../Voice Over.mp3';
import track from './timing/captions.json';
import {S} from './sfx';
import type {KSoundBook} from '../../styles/kinetic-editorial/components/sfx';
import {defineVideo} from '../../src/contract';

const WORDS = track.words as {i: number; text: string; t: number; end: number}[];
const w = (i: number) => WORDS[i].t;
const T = (i: number, extra: Partial<Token> = {}): Token => ({i, ...extra});
const r = (a: number, b: number) => +(w(b) - w(a)).toFixed(3);
const H = (i: number, extra: Partial<Token> = {}): Token => ({i, role: 'heavy', ...extra});

const scenes: KScene[] = [
	// ── HOOK (white) ──
	// K1: the hook question in the indigo title box, lime sphere on its corner
	{id: '01', first: 0, ground: 'white', title: [[T(0), T(1)], [T(2), T(3)], [T(4), T(5)]]},
	{
		id: '02', first: 6, ground: 'white', transition: 'zoom',
		head: [[T(6), T(7), T(8)], [T(9), H(10, {color: C.indigo})]],
		object: {name: 'megaphone', at: {slashAt: r(6, 10)}},
	},
	// ── PAIN (gray: the cut switches the ground) ──
	// K2: narration in serif, the no-show in heavy type, the calendar slot knocked out on «وما»
	{
		id: '03', first: 11, ground: 'gray',
		head: [[T(11), T(12), T(13)]],
		object: {name: 'calendarNoShow', at: {bookAt: w(12) - w(11) + 0.1, xAt: w(14) - w(11)}},
		foot: [[T(14, {role: 'heavy'}), T(15, {role: 'heavy', color: C.redOrange})]],
	},
	{
		id: '04', first: 16, ground: 'gray',
		head: [[T(16), T(17)], [H(18)]],
		object: {name: 'chair', dotted: true},
		foot: [[T(19), T(20, {role: 'wide', color: C.amber, k: 0.55})]],
	},
	{
		id: '05', first: 21, ground: 'gray',
		head: [[H(21, {k: 1.1})]],
		object: {name: 'stars'},
		foot: [[H(22, {color: C.redOrange, glitch: true, k: 0.7}), T(23), T(24), T(25)]],
	},
	{
		id: '06', first: 26, ground: 'gray',
		head: [[T(26), T(27), T(28)], [T(29), H(30, {color: C.indigo, k: 0.8})]],
		object: {name: 'barChart', at: {growAt: r(26, 29)}},
		foot: [[T(31), T(32)], [H(33, {k: 0.6}), T(34)]],
	},
	{
		id: '07', first: 35, ground: 'gray',
		head: [[T(35), T(36)], [T(37), T(38)]],
		object: {name: 'patients'},
		foot: [[H(39, {box: true, k: 0.8})]],
	},
	// K3: «يتذكر» heavy indigo with a glyph swap, the bell rings on it, «موعده» gets a selection box
	{
		id: '08', first: 40, ground: 'gray',
		head: [[T(40), T(41)], [T(42, {role: 'heavy', color: C.indigo, glitch: true})]],
		object: {name: 'bell', at: {ringAt: w(42) - w(40)}, dotted: true},
		foot: [[T(43, {box: true, k: 1.15})]],
	},
	// the hook's title box returns: the secret
	{id: '09', first: 44, ground: 'gray', title: [[T(44), T(45)], [T(46), T(47)], [T(48)]]},
	{
		id: '10', first: 49, ground: 'gray',
		head: [[T(49), H(50, {color: C.indigo, k: 0.75})], [T(51)]],
		object: {name: 'browserLogo', at: {logoAt: r(49, 52)}},
		foot: [[T(52, {box: true}), T(53, {box: true})]],
	},
	{
		id: '11', first: 54, ground: 'gray',
		head: [[T(54), T(55), T(56)], [T(57)]],
		object: {name: 'phoneTap', at: {tapAt: r(54, 58)}},
		foot: [[H(58, {color: C.green})]],
	},
	// K4: the reminder: «تذكير» heavy, the bubble pops on it, «الواتساب» in the wide steel face
	{
		id: '12', first: 59, ground: 'gray',
		head: [[T(59), T(60), T(61)], [T(62, {role: 'heavy', color: C.ink})]],
		object: {name: 'phoneReminder', at: {bubbleAt: w(62) - w(59)}},
		foot: [[T(63), T(64, {role: 'wide', color: C.steel, k: 0.5})], [T(65), T(66)]],
	},
	{
		id: '13', first: 67, ground: 'gray',
		head: [[T(67), T(68)], [T(69)]],
		object: {name: 'deskPhone', at: {slashAt: r(67, 71)}},
		foot: [[T(70), H(71, {color: C.redOrange, strikeAt: w(71) + 0.3})]],
	},
	{
		id: '14', first: 72, ground: 'gray',
		head: [[T(72), T(73)]],
		object: {name: 'target', at: {hitAt: r(72, 74)}},
		foot: [[H(74, {color: C.indigo, k: 1.2})]],
	},
	{
		id: '15', first: 75, ground: 'gray',
		head: [[H(75)]],
		object: {name: 'calendarGaps', at: {glowAt: r(75, 77)}},
		foot: [[T(76), H(77, {color: C.violet, k: 0.7})]],
	},
	{
		id: '16', first: 78, ground: 'gray',
		head: [[T(78), T(79), T(80)], [H(81)]],
		object: {name: 'browserSlots', at: {glowAt: r(78, 81)}},
		foot: [[T(82)]],
	},
	{
		id: '17', first: 83, ground: 'gray',
		head: [[T(83), T(84, {box: true})]],
		object: {name: 'newBooking', at: {fillAt: r(83, 85)}},
		foot: [[H(85), T(86)]],
	},
	{
		id: '18', first: 87, ground: 'gray',
		head: [[T(87)]],
		object: {name: 'moon'},
		foot: [[H(88), H(89, {color: C.indigo})]],
	},
	{
		id: '19', first: 90, ground: 'gray',
		head: [[T(90), H(91, {color: C.indigo, k: 0.8})]],
		object: {name: 'barChartFull', at: {growAt: r(90, 91)}},
		foot: [[T(92), T(93), T(94)], [T(95, {box: true})]],
	},
	// ── OFFER (white again: the cut back to white marks the offer) ──
	// K5: 750 counts up in the wide amber face with a glow, 1500 struck on «ألف», stars in the corners
	{
		id: '20', first: 96, ground: 'white', stars: true, align: 'center',
		head: [[T(96), T(97)]],
		mid: [[T(98, {role: 'wide', color: C.amber, k: 1.5, count: {to: 750, end: w(100)}})], [T(100, {role: 'heavy', k: 0.6})]],
		foot: [[T(101), T(102, {role: 'wide', show: '1500', k: 0.55, strikeAt: w(103) + 0.1})]],
	},
	{
		id: '21', first: 104, ground: 'white',
		head: [[T(104)]],
		object: {name: 'comment', at: {typeAt: r(104, 105)}},
		foot: [[H(105, {color: C.indigo, box: true, k: 0.8})], [T(106)]],
	},
	{
		id: '22', first: 107, ground: 'white',
		head: [[T(107), T(108)]],
		object: {name: 'planePhone', at: {arriveAt: r(107, 109)}},
		foot: [[H(109, {k: 0.8})]],
	},
	{
		id: '23', first: 110, ground: 'white',
		head: [[H(110, {k: 0.8})], [T(111), T(112), T(113)]],
		object: {name: 'share', at: {shareAt: 0.15, clinicsAt: r(110, 115)}},
		foot: [[T(114), H(115, {color: C.indigo, k: 0.8})]],
	},
];

// Sound book (style.md §11, SFX only): role → this video's sounds. Rotating lists avoid an obvious loop.
const sound: KSoundBook = {
	'cut.zoom': S.zoom,
	'cut.push': [S.swishA, S.swishB],
	'cut.swipe': [S.swishB, S.swishA],
	'cut.chapter': S.thud,
	'title.in': S.thump,
	'obj.in': [S.popA, S.popB],
	slash: S.marker,
	strike: S.marker,
	book: S.click,
	x: S.thump,
	bell: S.bell,
	bubble: S.chat,
	grow: S.swoosh,
	reveal: S.shimmer,
	tap: S.tap,
	ring: {...S.ring, peak: 0.05, maxDur: 1.6}, // from the file start, stops before the slash
	fly: S.swoosh,
	hit: S.hit,
	glow: S.shimmer,
	key: S.key,
	check: S.ding,
	pop: [S.popA, S.popB],
	select: S.click,
	'count.tick': S.tick,
	'count.land': S.ding,
};

export const dentalKinetic: KFilm = {id: 'DentalKinetic', durationSec: 64.4, dir: 'rtl', voiceOver: vo, words: WORDS, scenes, brand: {Mark: DentalNMark}, sound};

/** The five keyframes: each scene fully built, just before the next scene starts. */
export const K_FRAMES = [
	{name: 'K1', scene: '01'},
	{name: 'K2', scene: '03'},
	{name: 'K3', scene: '08'},
	{name: 'K4', scene: '12'},
	{name: 'K5', scene: '20'},
].map(({name, scene}) => {
	const i = scenes.findIndex((s) => s.id === scene);
	const next = scenes[i + 1] ? w(scenes[i + 1].first) : dentalKinetic.durationSec;
	return {name, frame: Math.round((next - 0.25) * 30)};
});

// engine registration (src/contract.ts)
export default defineVideo({
	style: 'kinetic-editorial',
	film: dentalKinetic,
	// sound check: the SFX alone, no VO (render with --codec=wav)
	variants: {sfxcheck: {film: {...dentalKinetic, voiceOver: undefined}, format: 'vertical'}},
});
