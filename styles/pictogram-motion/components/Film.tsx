// Film = the card list laid on the voice-over timeline, joined by grid
// transitions; chapter changes get a full-contrast pattern flash (style.md §8).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {Card, CardData, ChapterData, Dir, Format} from './Card';
import {CELL, GroundName, themeFor, resolveAccent} from './tokens';
import {Pattern} from './Pattern';
import {Brand} from './pictograms';
import {TransitionKind, WINDOWS, flashRowOffset, reveal} from './transitions';
import {planCues, SoundBook} from './sfx';
import type {CaptionWord} from './Caption';
import {ArcCaption, arcGeometry} from './ArcCaption';
import type {GridKind} from './Grid';
import {MorphSpec, anchorsFor, carrierAt, collapseScale, growScale, roleColor} from './morph';
import './fonts';

export type FilmData = {
	id: string;
	durationSec: number;
	dir: Dir;
	brand?: Brand;
	voiceOver?: string;
	chapters: ChapterData[];
	/** chapters told as one lateral track: every cut inside them is a whip */
	trackChapters?: number[];
	cards: (Omit<CardData, 'end'> & {
		transition?: TransitionKind;
		/** this scene's sounds, by role */
		sfx?: SoundBook;
		/** override the pictogram's entry / handover shapes (morph.ts) */
		morph?: MorphSpec;
	})[];
	/** the film's sounds by role (cuts, shared actions); a scene's own `sfx` wins */
	sound?: SoundBook;
	/** full captions: every spoken word with its onset (from tools/captions.py). Omit for key-phrase titles. */
	captions?: CaptionWord[];
	/** how full captions are shown: `arc` = one turning wheel of words (default since 0.8.0), `chunks` = 3-line blocks */
	captionStyle?: 'arc' | 'chunks';
	/** background grid kind (style.md §3); omit for the low-contrast pattern */
	grid?: GridKind;
	/** the one ground colour of the whole film (style.md §3) */
	ground?: GroundName;
};

/** Every scene change is a shape morph (style.md §8, since 0.7.0); a card may still force another kind. */
export const planTransitions = (film: FilmData): TransitionKind[] =>
	film.cards.map((c, i) => (i === 0 ? 'cut' : c.transition ?? 'morph'));

export const Film: React.FC<{film: FilmData; format: Format}> = ({film, format}) => {
	const frame = useCurrentFrame();
	const {fps, width: W, height: H} = useVideoConfig();
	const time = frame / fps;
	const accent = resolveAccent(film.brand?.color, film.ground);
	const kinds = planTransitions(film);
	const n = film.cards.length;
	const startOf = (i: number) => film.cards[i].start;
	const endOf = (i: number) => (i + 1 < n ? startOf(i + 1) : film.durationSec);
	const arc = !!film.captions && (film.captionStyle ?? 'arc') === 'arc';
	// the scene on screen now (its hue colours the caption marker)
	const curIdx = film.cards.reduce((a, c, i) => (time >= c.start ? i : a), 0);
	const curTheme = themeFor(film.chapters.find((c) => c.n === film.cards[curIdx].chapter)!.hue, accent, film.ground);

	return (
		<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
			{film.cards.map((card, i) => {
				const kIn = kinds[i];
				const win = WINDOWS[kIn];
				const kOut = i + 1 < n ? kinds[i + 1] : 'cut';
				const winOut = WINDOWS[kOut];
				const from = Math.max(0, Math.round((startOf(i) - win.pre) * fps));
				const to = Math.min(Math.round(film.durationSec * fps), Math.round((endOf(i) + winOut.post) * fps));
				const chapter = film.chapters.find((c) => c.n === card.chapter)!;

				// incoming reveal for this card, outgoing motion caused by the next cut
				const eIn = (time - (startOf(i) - win.pre)) / (win.pre + win.post);
				const rin = reveal(kIn, Math.min(1, Math.max(0, eIn)), W, H, film.dir);
				const eOut = i + 1 < n ? (time - (startOf(i + 1) - winOut.pre)) / (winOut.pre + winOut.post) : -1;
				const rout = eOut > 0 ? reveal(kOut, Math.min(1, eOut), W, H, film.dir) : null;
				const style: React.CSSProperties = {
					overflow: 'hidden', // pictogram bands slide from off-card; never let them spill onto the neighbour
					...(eIn < 1 ? rin.inStyle : {}),
					...(rout ? rout.outStyle : {}),
					visibility: eIn < 1 && rin.hideIncoming ? 'hidden' : 'visible',
				};
				// shape morph: old pictogram collapses into its handover shape, the carrier travels, the new one grows out
				let morph: React.ComponentProps<typeof Card>['morph'];
				if (kIn === 'morph' || kOut === 'morph') {
					const mine = anchorsFor(card.pictogram?.name, card.morph);
					const relIn = time - startOf(i);
					const relOut = i + 1 < n ? time - startOf(i + 1) : -99;
					const inScale = kIn === 'morph' ? growScale(relIn, mine.quick) : 1;
					const outScale = kOut === 'morph' ? collapseScale(relOut) : 1;
					const growing = inScale < 1;
					const anchor = growing ? mine.in : mine.out;
					const carrierFor = (j: number, rel: number) => {
						const a = film.cards[j - 1];
						const b = film.cards[j];
						const ta = themeFor(film.chapters.find((c) => c.n === a.chapter)!.hue, accent, film.ground);
						const tb = themeFor(film.chapters.find((c) => c.n === b.chapter)!.hue, accent, film.ground);
						const A = anchorsFor(a.pictogram?.name, a.morph).out;
						const bb = anchorsFor(b.pictogram?.name, b.morph);
						return carrierAt(rel, A, roleColor(ta, A.c), bb.in, roleColor(tb, bb.in.c), bb.quick);
					};
					// before its own T the outgoing card shows the carrier on top; from T the incoming card shows it underneath
					const outCarrier = kOut === 'morph' && relOut < 0 ? carrierFor(i + 1, relOut) : null;
					const carrier = outCarrier ?? (kIn === 'morph' && relIn >= 0 ? carrierFor(i, relIn) : null);
					morph = {
						scale: Math.min(inScale, outScale),
						origin: {x: anchor.x + anchor.w / 2, y: anchor.y + anchor.h / 2},
						carrier,
						carrierAbove: !!outCarrier,
					};
				}
				// cards opened by a flash start building once the flash clears
				const introDelay = kIn === 'flash' ? win.post * 0.6 : 0;
				return (
					<Sequence key={card.id} from={from} durationInFrames={Math.max(1, to - from)} name={`${card.id} ${chapter.label} (${kIn})`}>
						<AbsoluteFill style={style}>
							<Card
								card={{...card, end: endOf(i)}}
								index={i}
								total={n}
								chapter={chapter}
								format={format}
								dir={film.dir}
								accent={accent}
								brand={film.brand}
								timeOffset={(from / fps) - startOf(i)}
								introDelay={introDelay}
								grid={film.grid}
								ground={film.ground}
								morph={morph}
								captions={arc ? undefined : film.captions?.filter((w) => w.t >= startOf(i) - 0.02 && w.t < endOf(i) - 0.02)}
								tagAt={arc ? arcGeometry(format, film.dir, W).tag : undefined}
							/>
						</AbsoluteFill>
					</Sequence>
				);
			})}

			{/* chapter flashes */}
			{film.cards.map((card, i) => {
				if (kinds[i] !== 'flash') return null;
				const T = startOf(i);
				const {pre, post} = WINDOWS.flash;
				if (time < T - pre || time > T + post) return null;
				const chapter = film.chapters.find((c) => c.n === card.chapter)!;
				const theme = themeFor(chapter.hue, accent);
				return (
					<Pattern key={`flash-${card.id}`} width={W} height={H} tones={theme.tones} base={theme.bg} contrast="full"
						seed={`flash-${card.id}`} rowOffset={flashRowOffset(time, T, W)} style={{zIndex: 10}} />
				);
			})}

			{arc && <ArcCaption words={film.captions!} time={time} format={format} dir={film.dir} width={W} theme={curTheme} />}

			{film.voiceOver && <Audio src={film.voiceOver} />}

			{/* SFX (style.md §11): placed by hit time; the file starts at hit − its peak offset */}
			{planCues(film, kinds).map((c, i) => {
				const from = Math.max(0, Math.round((c.hit - c.sfx.peak) * fps));
				const len = Math.round((c.sfx.maxDur ?? 3) * fps);
				const gain = c.gain;
				const fade = 4; // frames of fade-out when a long file is cut short
				return (
					<Sequence key={`sfx-${i}`} from={from} durationInFrames={len} name={`sfx ${c.role}`} layout="none">
						<Audio src={c.sfx.src} volume={(f) => (c.sfx.maxDur ? gain * Math.min(1, (len - f) / fade) : gain)} />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};

export const FORMATS: Record<Format, {width: number; height: number}> = {
	vertical: {width: 1080, height: 1920},
	horizontal: {width: 1920, height: 1080},
};
export {CELL};
