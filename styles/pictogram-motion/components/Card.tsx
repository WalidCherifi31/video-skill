// One card = one pictogram doing one action + a huge title + a second-language
// line + mono HUD. Layout per format and reading direction (style.md §2).
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {CELL, FONTS, GroundName, HueName, markerFor, themeFor} from './tokens';
import {Pattern} from './Pattern';
import {BandAssemble, Grain} from './Stage';
import {Hud, MaskReveal, TagChip, easeOutExpo} from './Type';
import {Brand, PICTOGRAMS} from './pictograms';
import {measure100, useFontsReady} from './fonts';
import {Caption, CaptionWord} from './Caption';
import {Grid, GridKind} from './Grid';
import type {Carrier} from './morph';

export type TitleLine =
	| string
	| {
			text: string;
			scale?: number; // relative to the fitted size of the first line
			countTo?: {token: string; to: number; t0: number; t1: number};
			strike?: {token: string; t: number};
			accent?: boolean;
	  };

export type CardData = {
	id: string;
	start: number; // s
	end: number; // s
	chapter: number;
	kind?: 'card' | 'pattern';
	title: TitleLine[];
	second?: string; // second-language line
	tag?: string;
	pictogram?: {name: string; params?: Record<string, unknown>};
};
export type ChapterData = {n: number; label: string; hue: HueName};
export type Format = 'vertical' | 'horizontal';
export type Dir = 'rtl' | 'ltr';

const S = CELL;

const lineText = (l: TitleLine) => (typeof l === 'string' ? l : l.text);

const TitleLineView: React.FC<{line: TitleLine; t: number; fontSize: number; color: string; accent: string}> = ({
	line, t, fontSize, color, accent,
}) => {
	if (typeof line === 'string') return <>{line}</>;
	let text = line.text;
	if (line.countTo) {
		const {token, to, t0, t1} = line.countTo;
		const v = Math.round(interpolate(t, [t0, t1], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOutExpo}));
		text = text.replace(token, String(v));
	}
	const c = line.accent ? accent : color;
	if (line.strike && text.includes(line.strike.token)) {
		const [a, b] = text.split(line.strike.token);
		const p = interpolate(t, [line.strike.t, line.strike.t + 0.3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOutExpo});
		return (
			<span style={{color: c}}>
				{a}
				<span style={{position: 'relative', display: 'inline-block'}}>
					{line.strike.token}
					<span style={{position: 'absolute', left: '-4%', top: '52%', height: fontSize * 0.11, width: `${108 * p}%`, background: accent, borderRadius: 999}} />
				</span>
				{b}
			</span>
		);
	}
	return <span style={{color: c}}>{text}</span>;
};

const CarrierShape: React.FC<{c: Carrier}> = ({c}) => (
	<rect x={c.x} y={c.y} width={Math.max(0, c.w)} height={Math.max(0, c.h)} rx={Math.min(c.r, c.w / 2, c.h / 2)} fill={c.color} />
);

export const Card: React.FC<{
	card: CardData;
	index: number;
	total: number;
	chapter: ChapterData;
	format: Format;
	dir: Dir;
	accent?: string;
	brand?: Brand;
	/** seconds to add to the Sequence-local time so that t = 0 at the card's cut */
	timeOffset?: number;
	/** extra wait before the entrance (e.g. while a chapter flash covers the frame) */
	introDelay?: number;
	/** full-caption mode: this card's spoken words (absolute times). Replaces the title + second line. */
	captions?: CaptionWord[];
	/** arc-caption mode (captions drawn by the film): the tag chip sits at this point, centred */
	tagAt?: {x: number; y: number};
	/** background grid (style.md §3); omit for the v0.5 low-contrast pattern */
	grid?: GridKind;
	/** the film's one ground colour (style.md §3) */
	ground?: GroundName;
	/** shape-morph state (style.md §8): pictogram scale about `origin` (600-box units) and the carrier shape */
	morph?: {scale: number; origin: {x: number; y: number}; carrier?: Carrier | null; carrierAbove?: boolean};
}> = ({card, index, total, chapter, format, dir, accent, brand, timeOffset = 0, introDelay = 0, captions, tagAt, grid = 'dots', ground = 'offwhite', morph}) => {
	const frame = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();
	const fontsReady = useFontsReady();
	const t = frame / fps + timeOffset; // seconds since the cut (negative during the incoming transition)
	const te = t - introDelay; // entrance clock
	const dur = card.end - card.start;
	const k = Math.min(1, dur / 1.4); // short cards compress every timing
	const theme = themeFor(chapter.hue, accent, ground);
	const marker = markerFor(theme);
	const vertical = format === 'vertical';
	const pad = 72;
	const seed = `c${card.id}`;

	// pattern rows: a seeded half-cell cut on some rows + slow drift in alternating directions
	const rowOffset = (r: number) => {
		const cut = random(`${seed}-cut-${r}`) < 0.45 ? (random(`${seed}-dir-${r}`) < 0.5 ? -S / 2 : S / 2) : 0;
		return cut + (r % 2 ? 1 : -1) * t * 16;
	};

	// ---- geometry per format ----
	const stage = vertical
		? {cx: width / 2, cy: 610, r: 410, picto: 640}
		: {cx: dir === 'rtl' ? 440 : width - 440, cy: height / 2, r: 360, picto: 560};
	const text = vertical
		? {top: 7 * S + 40, side: pad, width: width - pad * 2}
		: {top: 300, side: pad + 40, width: width - (pad + 40) - 1060};
	const band = vertical ? {x: 0, y: 6 * S, w: width, h: S} : {x: dir === 'rtl' ? 840 : width - 840 - S, y: 0, w: S, h: height};

	// ---- timings ----
	const pictoP = interpolate(te, [0, 0.75 * k], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOutExpo});
	const discScale = interpolate(te, [0, 0.5 * k], [0.6, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOutExpo});
	const sweep = interpolate(t, [0, Math.max(dur, 0.5)], [0, 1], {extrapolateRight: 'clamp'});

	// ---- title fitting ----
	const maxSize = vertical ? 250 : 200;
	const wrapBelow = vertical ? 175 : 140; // a single line smaller than this wraps into two
	const fit = (s: string) => (fontsReady ? (text.width / measure100(s, FONTS.arabic, 900)) * 100 * 0.96 : 100);

	// auto-wrap a single long title into the two most balanced lines
	let lines: TitleLine[] = card.title;
	if (lines.length === 1 && typeof lines[0] === 'string' && fit(lines[0]) < wrapBelow) {
		const words = lines[0].split(' ');
		let best: [string, string] | null = null;
		let bestW = Infinity;
		for (let i = 1; i < words.length; i++) {
			const a = words.slice(0, i).join(' ');
			const b = words.slice(i).join(' ');
			const w = Math.max(measure100(a, FONTS.arabic, 900), measure100(b, FONTS.arabic, 900));
			if (w < bestW) [bestW, best] = [w, [a, b]];
		}
		if (best) lines = best;
	}
	const scaleOf = (l: TitleLine) => (typeof l === 'string' ? 1 : (l.scale ?? 1));
	const firstFit = Math.min(maxSize, fit(lineText(lines[0])) / scaleOf(lines[0]));
	// plain wrapped lines share one size; scaled lines (e.g. price) follow the first line
	const base = lines.every((l) => typeof l === 'string') ? Math.min(maxSize, ...lines.map((l) => fit(lineText(l)))) : firstFit;
	let sizes = lines.map((l) => Math.min(base * scaleOf(l), fit(lineText(l))));
	// keep the whole text block inside its column
	const secondH = card.second ? 90 + (vertical ? 54 : 46) * 1.3 : 0;
	const tagH = card.tag ? 28 + 52 : 0;
	const avail = vertical ? height - 150 - text.top : height - 2 * text.top + 120;
	const titleH = sizes.reduce((s, v) => s + v * 1.18, 0);
	if (titleH + secondH + tagH > avail) sizes = sizes.map((v) => (v * (avail - secondH - tagH)) / titleH);

	const Picto = card.pictogram ? PICTOGRAMS[card.pictogram.name] : undefined;
	const textAlign = dir === 'rtl' ? 'right' : 'left';

	return (
		<AbsoluteFill style={{background: theme.bg}}>
			{card.kind === 'pattern' ? (
				<Pattern width={width} height={height} tones={theme.tones} base={theme.bg} contrast="full" seed={seed} rowOffset={rowOffset} />
			) : (
				<>
					<Grid width={width} height={height} kind={grid} color={theme.ink} />
					{Picto && !morph && (
						<div style={{position: 'absolute', left: stage.cx - stage.picto / 2, top: stage.cy - stage.picto / 2}}>
							<BandAssemble size={stage.picto} progress={pictoP}>
								<Picto theme={theme} t={t} params={card.pictogram?.params} brand={brand} />
							</BandAssemble>
						</div>
					)}
					{morph && (
						<svg width={stage.picto} height={stage.picto} viewBox="0 0 600 600"
							style={{position: 'absolute', left: stage.cx - stage.picto / 2, top: stage.cy - stage.picto / 2, overflow: 'visible'}}>
							{morph.carrier && !morph.carrierAbove && <CarrierShape c={morph.carrier} />}
							{Picto && morph.scale > 0.001 && (
								<g transform={`translate(${morph.origin.x} ${morph.origin.y}) scale(${morph.scale}) translate(${-morph.origin.x} ${-morph.origin.y})`}>
									<Picto theme={theme} t={t} params={card.pictogram?.params} brand={brand} />
								</g>
							)}
							{morph.carrier && morph.carrierAbove && <CarrierShape c={morph.carrier} />}
						</svg>
					)}
				</>
			)}

			{/* text column */}
			<div
				style={{
					position: 'absolute',
					top: card.kind === 'pattern' ? (vertical ? 760 : 360) : text.top,
					[dir === 'rtl' ? 'right' : 'left']: text.side,
					width: text.width,
					textAlign,
					direction: dir,
					...(card.kind === 'pattern' ? {background: theme.tones[0], padding: '40px 48px', borderRadius: 24, width: text.width - 96} : {}),
				}}
			>
				{captions && (
					<Caption words={captions} time={card.start + t} fontSize={vertical ? 104 : 78} maxWidth={text.width} ready={fontsReady}
						color={theme.ink} dir={dir} keyBg={marker.bg} keyFg={marker.fg} />
				)}
				{!captions && !tagAt && lines.map((l, i) => {
					const fs = sizes[i];
					return (
						<MaskReveal key={i} t={te} delay={(0.12 + i * 0.08) * k} dur={0.5 * k} bleed={fs * 0.4}>
							<div
								style={{
									fontFamily: `'${FONTS.arabic}', '${FONTS.latin}'`,
									fontWeight: 900,
									fontSize: fs,
									lineHeight: 1.12,
									letterSpacing: '-0.01em',
									color: card.kind === 'pattern' ? theme.paper : theme.ink,
									whiteSpace: 'nowrap',
								}}
							>
								<TitleLineView line={l} t={t} fontSize={fs} color={card.kind === 'pattern' ? theme.paper : theme.ink} accent={theme.accent} />
							</div>
						</MaskReveal>
					);
				})}
				{!captions && !tagAt && card.second && (
					<MaskReveal t={te} delay={(0.2 + lines.length * 0.08) * k} dur={0.45 * k} style={{marginTop: Math.max(10, sizes[sizes.length - 1] * 0.4)}}>
						<div
							style={{
								fontFamily: `'${FONTS.latin}'`,
								fontWeight: 800,
								fontSize: vertical ? 54 : 46,
								letterSpacing: '-0.01em',
								color: card.kind === 'pattern' ? theme.paper : theme.ink,
								opacity: 0.88,
								direction: 'ltr',
								textAlign,
							}}
						>
							{card.second}
						</div>
					</MaskReveal>
				)}
				{card.tag && !tagAt && (
					<MaskReveal t={te} delay={(0.3 + lines.length * 0.08) * k} dur={0.4 * k} style={{marginTop: captions ? 36 : 28}}>
						<TagChip text={card.tag} bg={marker.bg} fg={marker.fg} />
					</MaskReveal>
				)}
			</div>

			{card.tag && tagAt && (
				<div style={{position: 'absolute', left: tagAt.x, top: tagAt.y, transform: 'translate(-50%, -50%)'}}>
					<MaskReveal t={te} delay={0.3 * k} dur={0.4 * k}>
						<TagChip text={card.tag} bg={marker.bg} fg={marker.fg} />
					</MaskReveal>
				</div>
			)}

			<Hud width={width} height={height} index={index} total={total} chapterNo={chapter.n} chapterLabel={chapter.label}
				color={card.kind === 'pattern' ? theme.paper : theme.ink} dir={dir} pad={pad} />
			<Grain />
		</AbsoluteFill>
	);
};
