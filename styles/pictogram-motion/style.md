---
name: pictogram-motion
version: 0.8.0-draft
status: pilot: user edits after the rebuild test (one grid kind, lighter grid, no corner text, arc captions); stills + test clip waiting on the user
source_brief: ../../STYLE.md
---

# Pictogram Motion

> Draft that grows during the pilot. Sections marked **TBD** are filled in as each phase is approved.

## Changelog
- 0.8.0-draft (2026-12-08): **user edits**. One grid kind per film, never mixed (default `dots`; `layered` no longer used) and about half the opacity. Corner HUD text removed (progress ticks stay). **Arc captions**: one turning wheel of words for the whole film; each word reaches the top of the arc, upright, on its spoken onset and wears the marker there (`components/ArcCaption.tsx`). Key words are no longer marked (every word is, when spoken). Tag chip moves inside the arc's bowl.
- 0.7.1-draft (2026-12-08): keyframes v03 and the morph look approved. Handover / entry shapes written for **all 24 pictograms** (no centre-disc fallback left in the pilot). **Quick morph** variant (`card.morph.quick`) for scenes whose first action comes within 0.5 s of the change. Every action role now has a per-scene Soundza sound in the pilot video. Full draft v03 rendered and mastered.
- 0.7.0-draft (2026-12-08): **refactor R2, user choices**: one plain ground for the whole film (off-white `#F4F1EA`; gray `#E3E3E0` as option), no colour backgrounds, no sun disc, no pattern band, no chapter flashes, no whip track. Illustrations in a vivid "Pop" set (cobalt, vermilion, emerald, violet, ink + signal yellow). Every scene change is a **shape morph** (option B): `components/morph.ts`, hand-written handover shapes per pictogram (9 so far). Captions and HUD always ink. Keyframes v03 + morph test clips rendered.
- 0.6.0-draft (2026-12-08): **refactor R2** started (user request). Background grid in three kinds (`components/Grid.tsx`: continuous lines, dotted lines, dots on the crossings; plus a layered mix), test stills in `keyframes/grid-test/`; which kind is used where is still the user's choice. Icons8 icons and Ouch illustrations allowed as a source (§6). Continuous scene-to-scene motion: options shown to the user, not chosen yet.
- 0.5.0-draft (2026-12-08): **refactor R1** (user request). Full word-synced captions replace key-phrase titles and the English second line (§5). One illustration per spoken idea, each action on the word that names it, muted-read test (§6). The style owns no sounds: it owns the sound **rules and roles**; each video picks its own SFX per scene from Soundza and keeps them in `videos/<slug>/sfx/` (§11). New `Caption.tsx`, `pictograms/story.tsx` (12 pictograms). Keyframes v02 need re-approval; motion v01 / sound v02 approvals predate this refactor.
- 0.4.0-draft (2026-12-08): sound layer: 15-file Soundza palette in `assets/sfx/` (+ license), `components/sfx.ts` places cues from the transition plan and action times; optional action-sound mode; `tools/master.py` masters to −14 LUFS / ≤ −1 dBTP. Draft v02 (transitions only) and v02-actions rendered for review.
- 0.3.1-draft (2026-12-08): **motion draft v01 approved**; reference copy in `references/motion-v01-540p.mp4`.
- 0.3.0-draft (2026-12-08): motion draft v01: transitions engine, chapter flashes, whip track, icon wall, 13 new pictograms; brand assets passed in per video (style never imports a brand).
- 0.2.3-draft (2026-12-08): **horizontal keyframes approved** (H1, H5); copies in `references/keyframes/`. Horizontal band column sits between stage and text; progress ticks 28 px.
- 0.2.2-draft (2026-12-08): motion-phase decisions: no music (SFX on transitions only, sourced from Soundza); cuts on spoken-word onsets; grid transitions inside chapters + 0.4 s full-contrast pattern flash between chapters; locked camera except a lateral whip-track through the pain chapter and an icon-wall pull-back at the end.
- 0.2.1-draft (2026-12-08): **vertical keyframes v01 approved** by the user; copies in `references/keyframes/`. Approved with: two-line balanced title wrap, two-line price title (accent count-up + struck old price), English chapter labels in the HUD.
- 0.2.0-draft (2026-12-08): engine built in Remotion (`components/`); keyframes v01 rendered. Added title auto-wrap, descender bleed under masks, exact-landing expo easing, vertical layout measurements.
- 0.1.0-draft (2026-12-08): pilot start. Adapted the brief to the system rules: 30 fps, Remotion/SVG engine, Arabic RTL, key-phrase captions, invented clinic palette.

## 1. Identity
- Three ingredients only: a square-grid pattern of discs, half-discs and motif cells whose rows slide; geometric pictograms (round-capped bars, discs, capsules, rings; faceless disc-headed figure only when needed); bold bilingual type that slides up out of masks.
- Mode for VO promos: **story in pictograms**. Each card has one pictogram doing one action, a huge title, a second-language line and a mono HUD.
- Flat colour, light grain, one soft light sweep is the only gradient. No 3D, no outlines, no dissolves, no depth of field, no handheld shake.

## 2. Formats
| | Vertical 1080×1920 | Horizontal 1920×1080 |
|---|---|---|
| Grid cell | 180 px (width/6) | 180 px (height/6) |
| Stage | rows 1–6, top | left half (RTL) / right half (LTR) |
| Text column | lower rows, aligned to the reading side | right column (RTL) / left column (LTR) |
| HUD | progress ticks at the bottom only (no corner text since 0.8.0) | same |
| Horizontal measures | — | disc centre (440, 540) RTL / mirrored LTR, r 360; pictogram 560 px; full-contrast band column at x 840–1020 between stage and text; text column x 1060–1808 (RTL) |
| Vertical measures | disc centre (540, 610), r 410; pictogram 640 px; full-contrast band row at y 1080–1260; text column from y 1300, side margin 72 px | — |
- Frame rate: **30 fps**. Motion blur only inside transitions (sub-frame sampling). Horizontal proof approved (H1, H5).

## 3. Colour roles (since 0.7.0)
- **One ground for the whole film**, never a colour field: off-white `#F4F1EA` (default) or gray `#E3E3E0` (film `ground`). No disc, no pattern band, no colour flashes behind anything.
- **Background grid** on the ground, in ink at low opacity, 90 px step (`components/Grid.tsx`, film `grid`). **One kind per film, never mixed** (since 0.8.0): `dots` (a dot on each crossing, r 4, 20 %; **default**), `lines` (continuous, 9 %), `dashed` (dotted lines, 13 %). The grid must stay in the background: if it reads before the illustration, lower it. (`layered` stays in the code, unused.)
- **Colour lives in the illustrations**, in a vivid "Pop" set. A chapter = one main hue for its pictograms; the hue changes between chapters, the ground never does.

| Hue | Tones (darkest → lightest, **main**) | Chapter accent |
|---|---|---|
| cobalt | #0B1A7A #1530C8 **#2747FF** #7D8FFF #C9D0FF | vermilion #FF3B1F |
| vermilion | #7A1405 #C42410 **#FF3B1F** #FF8C75 #FFD2C8 | cobalt #2747FF |
| emerald | #004D33 #007A52 **#00A060** #5FD6A5 #C2F2DD | pink #FF2E7E |
| violet | #2A0B7A #4A17C9 **#6C2BFF** #A98BFF #DDD0FF | vermilion #FF3B1F |
| ink | #0A0B0E **#15171C** … | vermilion #FF3B1F |
| signal yellow | #FFC21A: markers and fills inside dark shapes only, **never a main shape on the ground** (too little contrast) | |

- Pictogram roles (`themeFor`): `type` = main hue (ink on the ink chapter) · `gore` = ink details (the accent on the ink chapter) · `paper` = white, only *inside* coloured shapes (screens, slots) · `disc` = light tint of the hue, for light shapes that sit on the ground (thought / speech bubbles) · `accent` = the chapter's contrasting colour, **brand-replaceable** if the brand colour has ≥ 3:1 on the ground · `bg` = the ground (knock-outs).
- Captions, HUD and the price unit are always **ink**. Key-word marker and tag chip: the chapter's main hue with white text; on the ink chapter, yellow with ink text.
- Rule of thumb for a new pictogram: main shapes ≥ 3:1 against the ground; never white or yellow directly on the ground.
- Hue sets are chosen per topic; "Pop" is the default.

## 4. Typography
- Arabic title: **Alexandria 900**, auto-fit up to 250 px (vertical) / 200 px (horizontal), tight tracking, RTL (wrap rule below).
- Latin title / second line: **Inter Tight 800–900**.
- Meta/HUD: **DM Mono** ~22 px, wide tracking, Western digits.
- Bilingual: script language = big title; the other language = second line (switchable, never hand-edited per card).
- Text direction follows the script: Arabic mirrors the whole layout (alignment, HUD corners, progress fill right→left, stage side).

- Title fitting: one line if it fits at ≥ 175 px (vertical) / 140 px (horizontal); otherwise split into the two most balanced lines, both set at one shared size (max 250 / 200 px). The whole text block shrinks to stay above the progress bar.
- Masks keep 0.4 × font-size of room under each line: Arabic descenders (dots of ي, tails of ج) must never be clipped. Space under the last title line before the 2nd line is 0.4 × its font-size.
- Numbers that count up use the accent colour; struck numbers get an accent bar.

## 5. Captions
- Mode: **full captions** (since 0.5.0): every spoken word is on screen, synced to the VO.
- **Arc captions (default since 0.8.0, `components/ArcCaption.tsx`, film `captionStyle: 'arc'`):**
  - All the VO's words sit on **one wheel** (a circle) for the whole film, spaced by their measured width; a sentence end leaves a wider gap. The wheel never resets at a scene change.
  - The wheel turns so that **each word reaches the top of the arc on its spoken onset** (0.24 s cubic in-out turn, shorter when words come faster). At the top the word is upright (perpendicular to the radius) and wears the **marker** (chapter hue, white text; yellow + ink on the ink chapter), scaled up 8 %.
  - Words still to come wait down the reading side's far end (left in RTL), dimmed to 30 %; spoken words leave down the other side at 55 %; both fade out towards the ends of the arc.
  - Geometry: vertical apex (540, 1330), radius 660, 92 px, visible ±62°; horizontal apex at the text column's centre (x 1434 RTL, y 440), radius 680, 64 px, ±40°. The tag chip sits inside the arc's bowl (vertical y 1510, horizontal y 600).
  - Key words are not marked in arc mode: every word is, while it is spoken.
- **Chunk captions** (`captionStyle: 'chunks'`, the 0.5–0.7 look) stay available; the rules below apply to them.
- Word track: `tools/captions.py` builds `timing/captions.json` from the refined Whisper words (script = truth for words) and ffmpeg silences: onsets never inside a silence, strictly increasing (≥ 0.1 s apart); diacritics stripped.
- **Chunks** (`components/Caption.tsx`): at most **3 lines**, one fixed size per format (vertical 104 px, horizontal 78 px, Alexandria 900). A chunk breaks after every sentence end (`. ؟ ? ! …`) and after a clause comma once it holds ≥ 3 words; a phrase too long for 3 lines is cut into the fewest **equal** parts (no lonely last word). A chunk never crosses a scene cut.
- Inside a chunk, words not yet spoken wait at 30 % opacity and light up on their onset (≈ 0.1 s). The chunk enters with a short expo rise.
- **Key words** (chosen per video, `KEY_WORDS` in film.ts) wear a marker highlight: background `tones[0]`, text paper (on the neutral hue: accent background, bg text). About one per scene, on the word the illustration acts on.
- Display: the sentence dot and the ellipsis are dropped; `؟ ، «»` stay.
- The English second line is dropped (reversible: a film can still pass `title`/`line2` and no `captions`). The tag chip stays for offer details.

## 6. Visual vocabulary & allowed sources
- **One illustration per spoken idea** (since 0.5.0): the storyboard splits the VO into ideas, not sentences; each scene starts on its first spoken word and its action (slash, X, fill, ring, tap…) lands on the word that names it.
- **Muted-read test:** the storyboard carries a "muted read" column; with the sound off, the pictograms and the transitions between them must tell the same story as the VO. Re-use a pictogram (empty chair → filled chair) to carry a before/after across chapters.
- Built in code: SVG pattern, SVG pictograms, SVG logo. No AI images.
- **Icons8 is an allowed source** (since 0.6.0) for icons and illustrations the primitives can't draw well, through the installed Icons8 skills (`icons8` for icons, `ouch` for illustrations) and the Icons8 MCP:
  - Fit the look: flat, filled, mono or two-tone, no outlines-only, no 3D, no gradients, no photo-real. One pack (icons) and one style (illustrations) per video, never mixed.
  - Recolour to the theme roles (`type`, `gore`, `paper`, `accent`, `tones`): mono SVG inlined so the theme drives the colour. Multi-colour illustrations only where their colours can be mapped to the hue's tones.
  - Same size and place as a pictogram (600 × 600 stage box), entering with the normal pictogram entrance; animate parts only when the SVG has separable groups.
  - Like the sounds, assets are **per video**: `videos/<slug>/icons8/` with `icons8.json` (pack/style, id, name, licence tier). Preview with the free PNG links; fetch SVG only for the approved set.
  - Licence: videos are public, so use free-tier assets or the account's paid licence, and follow Icons8's attribution terms when free. Skip anything marked AI-generated (system rule: no AI images).
- Third-party brands (e.g. WhatsApp) are named in text only, never drawn as their marks.
- Random placement uses Remotion `random(seed)`, never `Math.random`.

## 7. Motion
- Two clocks per scene: `t` = seconds since the scene change (pictogram actions are timed on it, to the words that name them); `te` = entrance clock.
- **Continuity (since 0.7.0): the film never cuts.** The ground and the grid never move; between two scenes one shape carries the eye (§8). Captions change chunk on their words (§5).
- Easing: `easeOutExpo` for growth and reveals; `easeInOutExpo` for the carrier's travel; ease-in expo for the collapse. All land exactly on 1.
- Pictogram actions happen once, on their word: slot fills, X knock-outs, slashes, bell rings, taps, count-ups.
- The first action of a scene must land after its grow-in (≈ 0.45 s after the scene change); on a shorter gap, shorten that morph rather than move the action (it is tied to a word).

## 8. Transitions: shape morph (option B, since 0.7.0)
- Every scene change is a **shape morph** (`components/morph.ts`, transition kind `morph`):
  1. **collapse** (T − 0.30 → T − 0.08 s): the old pictogram shrinks into its *handover* shape, which stays put;
  2. **travel** (T − 0.15 → T + 0.22 s): that shape (the carrier) changes position, size, corner radius and colour into the new scene's *entry* shape; between two hues the colour switches mid-flight (a straight mix goes muddy);
  3. **grow** (T + 0.10 → T + 0.45 s): the new pictogram grows out of its entry shape, which it draws itself, so the carrier disappears unseen.
- Handover / entry shapes are rounded rectangles (a disc = w = h = 2r) in the 600 box, written by hand per pictogram in `HANDOVER` (never measured from the DOM). A scene can override them (`card.morph`). Pictograms without an entry fall back to a centre disc: every pictogram a film uses must have its own pair before the film ships (all 24 pilot pictograms do, since 0.7.1).
- **Quick morph** (`card.morph = {quick: true}`, since 0.7.1): when a scene's first action lands less than 0.5 s after its start, the carrier travels T − 0.20 → T + 0.06 s and the pictogram grows T → T + 0.22 s, so the action is never hidden by the grow-in. Collapse timing is unchanged.
- The hero keyframe of a scene is taken at the next scene start − 0.36 s, just before its collapse begins.
- **Pick pairs that tell the story**: the knocked-out slot becomes the empty chair's seat; the calendar becomes the website; the website becomes the slot board; the filled slot becomes the clock. The storyboard lists every pair.
- The old kinds (rows, columns, quarters, push, whip, flash) stay in the code for other styles; this style no longer uses them. Never dissolves, 3D moves, shake or depth of field.

## 9. Timing & sync
- **No music in this style.** No beat grid: every cut lands on the onset of the spoken word that opens the card.
- Onsets: Whisper word timings aligned to the script (`tools/align.py`), then each card start snapped to the end of the pause just before it (`tools/refine_onsets.py`): Whisper places sentence-initial words up to 0.6 s too early.
- Key actions (count-up landing, strike-through, slot filling) land on the words that name them.

## 10. Camera
- Locked flat frame. No tracks or whips since 0.7.0: movement comes from the morphing shapes, not the camera.
- The icon-wall ending (pull back from the logo tile to a 3×3 wall) is available but not used in the pilot film.

## 11. Sound
- **No music.** Voice-over + short SFX only. SFX sit **under** the VO: they punctuate the picture, never compete with speech.
- **The style owns rules, not sounds** (since 0.5.0). `components/sfx.ts` decides *when* a sound may happen and under which **role**; it holds no files.
  - every scene change: `cut.morph` (T − 0.05 s, the carrier in flight). Older kinds keep their roles (`cut.grid`, `cut.push`, `cut.whip`, `cut.flash.in` / `cut.flash`) for other styles;
  - every pictogram action: the roles in `ACTIONS` (fill, fill.done, book, x, slash, coins, pop, crowd, check, bell, lock, reveal, tap, bubble, ring, sit, glow, key, count.tick, count.land, strike, send, share), timed from the scene's word-synced params;
  - a count-up ticks every 1/15 of the value and lands on `count.land`.
- **Each video owns its sounds**, because every topic needs different ones: `videos/<slug>/sfx/` holds the wav files, `SOUNDZA-LICENSE.txt`, `manifest.json` (Soundza id, title, page, AI-generated flag, duration, measured `peak`; `tools/sfx_peaks.py`) and `index.ts` (one entry per sound with its gain).
- **Picking:** after the storyboard is approved, search Soundza (MCP `search_sounds` → `download_sound`) **per scene** for what that scene shows (a lock clicking shut, a crowd walking in, a chair settling…). Shared cut sounds can be reused across scenes; action sounds are chosen for their scene.
- **Role book:** `film.sound` maps roles to sounds for the whole film; a scene's `sfx` overrides any role for that scene only (scene first, then film). A role with no sound stays silent. An array rotates on each use (no obvious loop).
- **Placement by hit time:** a cue starts at `hit − peak`. Whooshes are biased a few frames early so they land in the pause before the word and never mask its first consonant.
- **Licence:** Soundza Standard License (no attribution required, "Sound effects: soundza.com" appreciated; never redistribute the files on their own). Mark AI-generated files in the license file.
- **Levels:** VO at 1.0; per-sound linear gains ≈ 0.14–0.6 in the video's `sfx/index.ts`. Check: the pre-master mix should be only ≈ 0.5–1 LU louder than the VO alone.
- **Master (after render):** `python3 tools/master.py <in.mp4> <out.mp4>`: gain → 4× oversampled limiter → AAC 256k, video copied. Target **−14 LUFS integrated, ≤ −1 dBTP measured on the final MP4**. Remotion has no limiter; never push `<Audio volume>` above 1.

## 12. Components
| File | What it holds |
|---|---|
| `tokens.ts` | grid cell, grounds, Pop hues & tones, colour roles (`themeFor`, `markerFor`), contrast guard (`resolveAccent`) |
| `fonts.ts` | bundled fonts from `assets/fonts/`, `useFontsReady`, canvas text measuring |
| `primitives.tsx` | Bar, Disc, Ring, Capsule, HalfDisc |
| `Pattern.tsx` | infinite seeded grid pattern; per-row offsets |
| `Stage.tsx` | SunDisc + light sweep, BandAssemble (pictogram entrance), Grain |
| `Type.tsx` | expo easings, MaskReveal, TagChip, Hud |
| `pictograms/` | calendar, dentalChair, phoneReminder, midnightBooking, priceTag |
| `Card.tsx` / `Film.tsx` | card layout per format & direction; film = cards on the VO timeline, transition planning, chapter flashes |
| `transitions.ts` | rows, columns, quarters, push, whip, flash: windows + reveal geometry |
| `pictograms/more.tsx` | megaphone, figure, phone parts; the per-card pictograms added in the motion phase; icon wall |
| `sfx.ts` | sound rules: cut and action events by role, `planCues` resolves roles scene-first from the video's sound book |
| `Caption.tsx` | full word-synced captions: chunking, dim-until-spoken, key-word marker |
| `Grid.tsx` | background grid: dots (default), lines, dashed; one kind per film |
| `ArcCaption.tsx` | arc captions: the word wheel, its turn timing and geometry per format |
| `morph.ts` | shape-morph continuity: handover / entry shapes per pictogram, carrier timing and geometry |
| `pictograms/story.tsx` | one-idea pictograms added in R1: coinsLost, thoughtCrossed, adsCrowd, crowdCheck, secret, receptionNoCall, chairArrive, browserSlots, newBooking, priceDrop, messageDocs, shareOut |
- Brand input: a film passes `brand = {name, Logo, color?}`; pictograms draw `brand.Logo`. The style folder never imports from `brands/`.
- Remotion props are JSON-serialised: bind film data (which holds the Logo component) in a closure in `Root.tsx`, never through `defaultProps`.
- Easing: Remotion's `Easing.exp` never reaches 1 (stops at 0.999); use the style's own `easeOutExpo`.

## 13. Pitfalls
- White (`paper`) or yellow directly on the off-white ground disappears → use `disc` (light tint) for bubbles, `gore`/ink for figures.
- Keyframes must be taken before the next morph's collapse (next scene start − 0.36 s), or the still shows a half-collapsed pictogram.
- On dark hues `theme.type === theme.paper` (cream): frames and outlines drawn in `type` vanish on cream surfaces → use `tones[0]`.
- Cream on light hues fails contrast → ink type.
- Sun disc vanishes on the dark neutral → use a lighter tone.
- Figure environments spread into the text column → mask the stage layer before the text column.
