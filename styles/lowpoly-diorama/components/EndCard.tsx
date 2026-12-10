// White 2D end card (style.md §1, §5b): headline, feature chips, the product, the brand, the button.
// Builds in a stagger from its start; the phone in the card lights up on `glowAt` (callback to 01).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {FACE} from './fonts';
import {ChatIcon} from './overlay';
import {PAL} from './World';

export type Brand = {name: string; Mark: React.FC<{size: number; color: string; ink?: string}>};
export type EndCardSpec = {
	head: [string, string]; chips: string[]; button: string; foot?: string;
	site: {name: string; cta: string}; bubble: string; accent: string; brandColor: string;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const EndCard: React.FC<{spec: EndCardSpec; brand: Brand; t: number; glowAt: number; scale?: number; horiz?: boolean}> = ({spec, brand, t, glowAt, scale = 1, horiz = false}) => {
	const s = scale;
	// vertical: one centred column. horizontal: text column on the reading side (right), product on the left.
	const col = (vTop: number, hTop: number): React.CSSProperties =>
		horiz ? {position: 'absolute', top: hTop * s, left: 1010 * s, right: 110 * s} : {position: 'absolute', top: vTop * s, left: 0, right: 0};
	const pop = (d: number, dur = 0.35) => interpolate(t, [d, d + dur], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.3))});
	const fade = (d: number) => interpolate(t, [d, d + 0.25], [0, 1], clamp);
	const glow = interpolate(t, [glowAt, glowAt + 0.25], [0, 1], clamp);
	const up = (d: number) => ({opacity: fade(d), transform: `translateY(${(1 - pop(d)) * 40 * s}px)`});
	const {Mark} = brand;
	return (
		<div style={{position: 'absolute', inset: 0, background: '#FDFDFD', fontFamily: FACE, direction: 'rtl', color: PAL.ink}}>
			<div style={{...col(230, 190), textAlign: 'center', ...up(0)}}>
				<div style={{fontSize: 92 * s, fontWeight: 900, lineHeight: 1.15}}>{spec.head[0]}</div>
				<div style={{fontSize: 64 * s, fontWeight: 800, color: spec.accent, lineHeight: 1.3}}>{spec.head[1]}</div>
			</div>
			<div style={{...(horiz ? col(0, 470) : {position: 'absolute', top: 500 * s, left: 90 * s, right: 90 * s}), display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14 * s, ...up(0.15)}}>
				{spec.chips.map((c) => (
					<div key={c} style={{fontSize: 28 * s, fontWeight: 700, padding: `${8 * s}px ${22 * s}px`, borderRadius: 14 * s, border: `${2 * s}px solid #E3E6EA`, background: '#F6F7F9', color: '#3A4250'}}>{c}</div>
				))}
			</div>
			{/* product: phone with the clinic site + a chat bubble */}
			<div style={{position: 'absolute', top: (horiz ? 175 : 680) * s, left: horiz ? 260 * s : 0, width: horiz ? 640 * s : undefined, right: horiz ? undefined : 0, display: 'flex', justifyContent: 'center', ...up(0.3)}}>
				<div style={{position: 'relative', width: 360 * s, height: 700 * s, borderRadius: 52 * s, background: '#15181E', padding: 16 * s, boxShadow: `0 ${30 * s}px ${60 * s}px rgba(20,30,40,0.25), 0 0 ${90 * s * glow}px ${16 * s * glow}px rgba(60,214,120,${0.55 * glow})`, transform: `rotate(-4deg)`}}>
					<div style={{width: '100%', height: '100%', borderRadius: 38 * s, overflow: 'hidden', background: '#F4F6F8', filter: `brightness(${0.82 + 0.18 * glow})`}}>
						<div style={{display: 'flex', alignItems: 'center', gap: 12 * s, padding: `${22 * s}px ${22 * s}px`, background: '#FFFFFF'}}>
							<Mark size={52 * s} color={spec.brandColor} ink="#FFFFFF" />
							<div style={{fontSize: 34 * s, fontWeight: 900}}>{spec.site.name}</div>
						</div>
						<div style={{margin: 18 * s, height: 250 * s, borderRadius: 22 * s, background: `linear-gradient(160deg, ${spec.brandColor}, #1D5F66)`, position: 'relative', overflow: 'hidden'}}>
							<div style={{position: 'absolute', bottom: 18 * s, right: 20 * s, color: '#fff', fontSize: 30 * s, fontWeight: 800, lineHeight: 1.25}}>ابتسامتك<br />علينا</div>
							<div style={{position: 'absolute', top: 26 * s, left: 26 * s, opacity: 0.35}}><Mark size={120 * s} color="rgba(255,255,255,0.25)" ink="#FFFFFF" /></div>
						</div>
						{[0, 1, 2].map((k) => (
							<div key={k} style={{margin: `${10 * s}px ${22 * s}px`, height: 18 * s, width: `${[80, 64, 72][k]}%`, borderRadius: 9 * s, background: '#DDE2E8'}} />
						))}
						<div style={{margin: `${26 * s}px ${22 * s}px`, height: 74 * s, borderRadius: 18 * s, background: spec.brandColor, color: '#fff', fontSize: 30 * s, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{spec.site.cta}</div>
					</div>
					<div style={{position: 'absolute', top: 360 * s, left: -250 * s, width: 330 * s, background: '#FFFFFF', borderRadius: 24 * s, padding: `${16 * s}px ${20 * s}px`, boxShadow: `0 ${16 * s}px ${36 * s}px rgba(20,30,40,0.22)`, fontSize: 26 * s, fontWeight: 700, lineHeight: 1.4, transform: `rotate(4deg) scale(${pop(0.55)})`, display: 'flex', gap: 10 * s, alignItems: 'flex-start'}}>
						<ChatIcon size={34 * s} color={PAL.green} />
						<span>{spec.bubble}</span>
					</div>
				</div>
			</div>
			<div style={{...col(1450, 640), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 * s, ...up(0.45)}}>
				<Mark size={64 * s} color={spec.brandColor} ink="#FFFFFF" />
				<div style={{fontSize: 46 * s, fontWeight: 900, direction: 'ltr'}}>{brand.name}</div>
			</div>
			<div style={{...col(1560, 750), display: 'flex', justifyContent: 'center', ...up(0.6)}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 16 * s, background: PAL.green, color: '#fff', fontSize: 44 * s, fontWeight: 900, padding: `${18 * s}px ${70 * s}px`, borderRadius: 999, boxShadow: `0 ${10 * s}px 0 #23A55A`}}>
					<ChatIcon size={52 * s} color="#FFFFFF" />
					{spec.button}
				</div>
			</div>
			{spec.foot && <div style={{...col(1720, 900), textAlign: 'center', fontSize: 32 * s, fontWeight: 700, color: '#5B6472', ...up(0.75)}}>{spec.foot}</div>}
		</div>
	);
};
