// Look test (style.md §14 #2): 5 s, silent, vertical. Side view: calm → pile-up (bubbles orbit, buzz,
// sweat, clock runs) → shock; hard cut; front view: proud, good symbols pop, sparkles. Sample captions.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {captionTrack, WordCaption} from './Caption';
import {useFontsReady} from './fonts';
import {type FaceState, HeroSit, HeroStand} from './Hero';
import {C} from './palette';
import {CoffeeTable, RoomFrontBack, RoomSide} from './Room';
import {Defs, Finish, type Icon, Sparkle, Symbol, Zigzag} from './symbols';

const CUT = 96;
const CAP_Y = 1470;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const BAD: {icon: Icon; tint?: string; count?: number}[] = [
	{icon: 'alert'}, {icon: 'chat'}, {icon: 'mail'}, {icon: 'alert', count: 3}, {icon: 'doc'},
	{icon: 'chat'}, {icon: 'app', tint: C.red}, {icon: 'mail'}, {icon: 'alert'}, {icon: 'chat', count: 9},
];
const GOOD: {icon: Icon; x: number; y: number; s: number}[] = [
	{icon: 'check', x: 290, y: 360, s: 1.35}, {icon: 'trophy', x: 820, y: 440, s: 1.1}, {icon: 'star', x: 220, y: 640, s: 0.9},
	{icon: 'like', x: 860, y: 690, s: 1}, {icon: 'heart', x: 230, y: 880, s: 0.9}, {icon: 'star', x: 800, y: 260, s: 0.8},
];
const SPARKS: [number, number, number, number][] = [
	[360, 300, 0.9, 0], [740, 340, 0.7, 9], [150, 760, 0.8, 4], [930, 560, 0.9, 13], [880, 880, 0.6, 6], [330, 1040, 0.7, 16], [720, 1060, 0.8, 2],
];

// sample voice-over words (seconds); the front shot's first word shows 1 frame after the cut (§5)
const WORDS = [
	{text: 'الإشعارات', t: 0.93}, {text: 'ما', t: 1.4}, {text: 'توقف', t: 1.67}, {text: 'أبداً', t: 2.07},
	{text: 'وكل', t: 2.4}, {text: 'شي', t: 2.5}, {text: 'فوق', t: 2.72}, {text: 'راسي', t: 2.98},
	{text: 'وأخيراً', t: 3.33}, {text: 'خلصت', t: 3.73}, {text: 'كل', t: 4.07}, {text: 'شي', t: 4.33},
];
const CAPS = captionTrack(WORDS, new Map([[8, CUT + 1]]));

const sideFace = (f: number): FaceState => {
	if (f < 24) return {eyes: f >= 14 && f <= 16 ? 'shut' : 'open', brows: 'none', mouth: 'smile'};
	const sweat = interpolate(f, [50, 80], [0.01, 1], clamp);
	if (f < 84) return {eyes: 'half', brows: 'worried', mouth: 'flat', bags: true, sweat};
	return {eyes: 'wide', brows: 'worried', mouth: 'shock', bags: true, sweat};
};

export const LookTest: React.FC = () => {
	const f = useCurrentFrame();
	const fonts = useFontsReady();
	if (!fonts) return null;
	const breath = Math.sin((f / 90) * Math.PI * 2);
	const side = f < CUT;
	const squash = (at: number) => (f >= at && f < at + 2 ? 0.035 : 0);

	if (side) {
		const min = 610 + interpolate(f, [60, 78], [0, 90], {...clamp, easing: Easing.inOut(Easing.cubic)});
		const spin = f >= 60 && f < 80 ? 1 : 0;
		const buzz = f >= 30 && f < 62;
		const shake = buzz ? (Math.floor(f / 2) % 2 ? 3 : -3) : 0;
		const rot = (f / 90) * 360;
		return (
			<AbsoluteFill style={{background: C.wall}}>
				<svg viewBox="0 0 1080 1920" width={1080} height={1920}>
					<Defs />
					<RoomSide min={min} spin={spin} />
					<HeroSit breath={breath} face={sideFace(f)} look={[-0.85, 0.7]} squash={squash(24) || squash(84)} shake={shake} glow={1} />
					{buzz && Math.floor(f / 3) % 2 === 0 && (
						<g>
							<Zigzag x={300} y={1080} a={-150} s={1.4} />
							<Zigzag x={290} y={1210} a={170} s={1.3} />
							<Zigzag x={300} y={1320} a={150} s={1.2} />
						</g>
					)}
					{BAD.map((b, i) => {
						const t0 = 28 + i * 5;
						const k = interpolate(f, [t0, t0 + 6], [0, 1], clamp);
						const fly = interpolate(f, [t0, t0 + 10], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
						const a = ((i * 36 + rot) * Math.PI) / 180;
						const ox = 640 + Math.cos(a) * 360;
						const oy = 580 + Math.sin(a) * 100;
						const x = 560 + (ox - 560) * fly;
						const y = 860 + (oy - 860) * fly;
						const tail = (Math.atan2(900 - y, 640 - x) * 180) / Math.PI;
						const depth = 0.85 + 0.15 * Math.sin(a);
						return <Symbol key={i} x={x} y={y} icon={b.icon} tint={b.tint} count={b.count} k={k} s={1.2 * depth} tail={tail} />;
					})}
					{f >= 84 &&
						[[-1, 0], [1, 0], [-0.6, -1]].map(([dx, dy], i) => {
							const t = interpolate(f, [84, 96], [0, 1], clamp);
							return (
								<path
									key={i}
									transform={`translate(${640 + dx * (240 + t * 140)} ${760 + dy * 120 - t * 60 + t * t * 90}) rotate(${dx * 40}) scale(${0.9})`}
									d="M0 -30 C 10 -14 18 0 18 10 C 18 22 9 30 0 30 C -9 30 -18 22 -18 10 C -18 0 -10 -14 0 -30 Z"
									fill={C.sweat}
									stroke="#2C6E93"
									strokeWidth={3}
								/>
							);
						})}
					<Finish w={1080} h={1920} />
				</svg>
				<WordCaption caps={CAPS} frame={f} y={CAP_Y} />
			</AbsoluteFill>
		);
	}

	const proud: FaceState = {eyes: f >= 128 && f <= 130 ? 'shut' : 'open', brows: 'flat', mouth: 'smile', blush: true};
	return (
		<AbsoluteFill style={{background: C.wall}}>
			<svg viewBox="0 0 1080 1920" width={1080} height={1920}>
				<Defs />
				<RoomFrontBack min={700} />
				<HeroStand breath={breath} face={proud} look={[0, 0]} />
				<CoffeeTable phone />
				{GOOD.map((g, i) => {
					const t0 = 100 + i * 5;
					const k = interpolate(f, [t0, t0 + 6], [0, 1], clamp);
					const bob = Math.sin((f + i * 11) / 14) * 6;
					const tail = (Math.atan2(600 - g.y, 540 - g.x) * 180) / Math.PI;
					return <Symbol key={i} x={g.x} y={g.y + bob} icon={g.icon} k={k} s={g.s} tail={tail} />;
				})}
				{SPARKS.map(([x, y, s, off], i) => (
					<Sparkle key={i} x={x} y={y} s={s} k={((f - 104 + off * 2) % 24) / 24} />
				))}
				<Finish w={1080} h={1920} />
			</svg>
			<WordCaption caps={CAPS} frame={f} y={CAP_Y} />
		</AbsoluteFill>
	);
};
