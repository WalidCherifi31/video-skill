---
name: teal-noir
version: 0.8.0
status: approved (2026-12-10): keyframes, motion, sound and the second test (rebuild, re-run on 0.7.0) approved by the user
orientations: [vertical, horizontal]
text_directions: [rtl]           # rendered and approved in RTL (Arabic pilot); LTR not rendered yet
source_reference: user's reference clip (58.5 s, 720×1280, 30 fps, English VO + music bed); frame sheets in references/
---

# Teal Noir

> Draft written from the analysis of the user's reference video (2026-12-09). The video itself is not stored here; `references/` holds frame sheets for study only (`frames-1s.png` one frame a second, `hero-frames-1..3.png` full-size stills, `transitions-1..2.png` 0.1 s strips around each transition). We adopt the **style** (ground, palette, type mix, object treatment, motion, transitions), never the reference's script, wording, compositions or the creator's branding.
> Sections marked **TBD** are decided during the pilot (storyboard → keyframes → motion → sound), as for every style (DECISIONS.md, style creation process). Measurements marked ≈ are read from 720 px frames and scaled to 1080.

## Changelog
- 0.8.0 (2026-12-10): **approved** (user: "Approve second test"). Ships in the video-skill plugin 0.2.0 with the pilot as the worked example `examples/clinic-teal` (its `sfx/` is the kit §11 refers to). Added `tools/scene-frames.mjs` (one still per scene, 0.1 s before the next transition's lead). §14 open choices 5–6 settled from the pilot. No rendering change.
- 0.7.0-draft (2026-12-09): **rebuild gaps written in** (user: "Yes, fix and re-run"; `videos/2026-12-09-clinic-cinematic-site-rebuild/REBUILD-REPORT.md`). §15 storyboard template + scene-spec grammar, parsed by `tools/specs.mjs` into `scenes.gen.json` and loaded with `fromSpecs` (`components/specs.ts`); `templates/film.ts` (new-video works). §5b rules: italic colour, light lead-in, a box on a word group = one merged token, sizes, satellites, corner bracket, object offset; §7 entrance by transition and object, the action floor as a spec-writing default; §9 the first scene's clock; §11 a sound brief with gains per role. Each rule checked against the pilot's 13 scenes (2 exceptions, left to the spec). The pilot storyboard gets its spec block; its 13 stills stay pixel-identical. No existing component changed.
- 0.6.0-draft (2026-12-09): after sound draft v01 the user asked to **remove the music and reduce the SFX volume**. Sound is now **SFX only** (no bed: `film.music`, `BED`, `bedVolume` removed) and `SFX_LEVEL` 0.5 → 0.25 (SFX −6 dB): VO + SFX now adds < 0.1 LU to the VO alone. Roles, hits and the end fade unchanged.
- 0.5.0-draft (2026-12-09): **sound phase**. Motion draft v01 approved (user). §11 written: sound roles, hit timing per transition kind and per object action, the end dive's whoosh + impact, a music bed ducked under the VO, levels measured on the pilot (bed ≈ 10 dB under speech, gaps ≈ 8.5 dB under speech), a 0.3 s fade at the last frame. Built in `components/sfx.ts` (`planTCues`, `bedVolume`, `cutHit`, `ACTIONS`, `SFX_LEVEL` 0.5, `BED`); `TFilm` gets `sound` + `music`.
- 0.4.0-draft (2026-12-09): **motion phase**. Horizontal H1 / H5 approved (user). 8 more code objects (`objects/more.tsx`: cinema phone + clapperboard, three same sites, static page, shot-by-shot phone, contact cards, halftone patient + trust shield, phone with teal sphere, paper plane to clinic cards), each acting on its word; registry in `objects/registry.ts`. Transitions built (§8, windows in `TT`): whip, slide, teal wipe + grid flash, block mosaic, zoom-through, fly-through, scatter, and the end dive; wipes cover the caption line too. Camera push-in (§10). Motion draft v01 rendered (540p, VO only, mastered −14 LUFS); 13 transitions and 16 actions checked frame by frame.
- 0.3.1-draft (2026-12-09): **vertical keyframes v01 approved** (user). Horizontal layout built (H1, H5): text column on the reading side centred on the object's height, 760 px object stage on the far side, ghost word kept inside the stage, satellites keep their place relative to the object. Vertical stills unchanged (K1, K5 pixel-identical).
- 0.3.0-draft (2026-12-09): **engine + vertical keyframes v01**. Storyboard v1 approved (user). Faces picked: heavy / light / ghost / caption **Cairo** (800 / 500 / 900 / 700), italic **Amiri Bold Italic**. Built `index.tsx`, `TealFilm.tsx`, `Ground.tsx`, `Type.tsx` (headline with box and slide-in, caption line with balanced chunks, ghost word, bracket), `objects/` (phone + clinic site, closing page, site layers, booking button, comment bubble) and `objects/ui.tsx` (14 satellite icons). Vertical layout set (§2). Scenes change by cut until the motion phase.
- 0.2.0-draft (2026-12-09): **open choices 1–4 settled** (user): headline + a full word-synced caption line (§5); objects code first, one Icons8 3D set toned gray + teal only for gaps (§6); ghost word = the scene's key word (§5b); music bed + SFX (§11). Pilot: new Kuwaiti Arabic VO about a cinematic clinic website (41 s, RTL).
- 0.1.0-draft (2026-12-09): created from the reference analysis. Identity, dark gradient ground with grid and diagonal streaks, one-accent teal palette, heavy-caps + italic-serif type mix with teal highlight boxes, monochrome-plus-teal object treatment, motion, eight transition kinds and sound measured from the reference. Conflicts with the system rules (captions, 3D objects, ghost word, music) written as open choices in §14. No components yet.

## 1. Identity
- **Dark, cinematic tech-editorial.** A charcoal ground lit from the top-left, a fine square grid, thin diagonal light streaks. One accent colour only: **teal**, which glows. Everything else is white, gray or silver.
- **One hero object per idea, centred, big** (≈ 55–65 % of the frame width), in a **monochrome + teal** treatment: silver / glass / halftone-gray bodies whose key part is teal and glowing (the sand in an hourglass, a dial face, the bullseye, a glowing card in a hand, a sphere inside a head).
- **Short headline type, not running text:** 2–3 short lines in a corner block (mostly top, on the reading side). White heavy caps + teal italic serif caps, one word often set on a **teal highlight box** with dark text.
- **Satellite UI bits** float around the object: small teal line icons (question marks, timer, flask, play button, arrows), teal checkbox tiles, glowing progress bars, small "notification" cards, teal **corner brackets** (an L shape) at the frame's top or bottom corner.
- **A giant ghost word** sits behind the object at mid-height, white at very low opacity, full frame width.
- **Motion is fast and physical:** objects drop in, whip out, the camera dives into an object; transitions are graphic (teal shape wipes, block-mosaic wipes, zoom-throughs). No frame is still: objects drift and rotate slowly, small dots travel along the streaks.
- **What it is not:** not a light or pastel style, not multi-colour (no second accent), not flat illustration, not word-by-word full-sentence typography (that is `kinetic-editorial`), no photographs in full colour (people are always halftone gray).

## 2. Formats
| | Vertical 1080×1920 | Horizontal 1920×1080 |
|---|---|---|
| Head block | top corner on the reading side, first line at y 175, 80 px margins, aligned to the reading-side margin (built 0.3.0) | text column on the reading side, 760 px wide, 120 px margin, centred on the object's height (built 0.3.1) |
| Hero object | centred, 920 px box from y 520 (+ a per-scene `dy`), drawn in a 700 unit viewBox (built 0.3.0) | stage on the far side, centred x 560 (RTL) / x 1360 (LTR), 760 px box from y 110 |
| Foot block | some scenes put the type low instead (≈ y 1500–1700), same alignment rules | in the column, under the head |
| Ghost word | from y 720, fit to 94 % of the width, white 7 %, behind the object | from y 330, inside a 1000 px band centred on the stage |
| Corner bracket | top corner on the reading side, 70 px from the side, 62 px from the top, arms 78 px, 22 px thick | same, scaled by the short side |
| Margins | ≈ 70 px sides | ≈ 110 px on the column side |
- Type scale: horizontal = 0.8 × vertical. Caption line at y 940, centred on the frame.
- Satellites are placed in vertical-frame units (distance from the reading-side edge, y from the top); in horizontal they keep their position relative to the object box.
- **Anchoring:** blocks are aligned to the **reading side** and start at its margin (reference, LTR: mostly right-aligned top-right blocks, some left-aligned blocks at top-left or bottom-left; the side alternates between scenes so the object and the type balance). For Arabic (RTL) the same rule mirrors; the alternation rule is TBD in the storyboard.
- Ground decorations (grid step, streaks, brackets) scale with the frame's **short side**.
- Frame rate: reference 30 fps; the system renders 30 fps.

## 3. Colour
| Role | Colour (≈ measured) | Replaceable? | Where |
|---|---|---|---|
| ground light | `#40464C` (top-left) | locked | the lit corner of the ground gradient |
| ground dark | `#1D1F21` (bottom-right) | locked | the far corner; linear-radial gradient between the two, light source top-left |
| grid | ≈ 4–6 % lighter than the ground under it, 1–1.5 px lines | locked | square grid |
| streak | white at ≈ 8–15 % | locked | thin 45° diagonal lines (rising to the right) and an occasional fat rounded translucent bar |
| **accent (teal)** | `#43CBC5` body, `#65DDD5` lit / glow | **brand-replaceable** | italic key words, highlight boxes, brackets, icons, the glowing part of every object, wipes |
| text | `#F4F7F9` (near white) | locked | heavy caps |
| text on accent | `#1E2A30` (dark slate) | locked (flips to white if the brand accent is dark; contrast guard ≥ 4.5:1) | the word inside a highlight box |
| silver / glass | `#C9CED3` → `#7D858C` gradients, white rim lights | locked | object bodies, glass, halftone people |
| ghost word | white at ≈ 6–9 % | locked | the giant word behind the object |
- **One accent only.** A brand colour may replace teal if it is a mid-to-light, saturated colour that glows on charcoal; otherwise the contrast guard keeps teal.
- Glow: the accent gets a soft outer glow (≈ 20–40 px blur, 40–60 % opacity) on objects, progress bars and the final sphere. Type does not glow.
- The ground never takes the accent except during a teal wipe (§8).

## 4. Typography: two faces, caps
| Role | Look (reference) | Latin candidate (open font) | Arabic candidate | Use |
|---|---|---|---|---|
| **Heavy** | white, all caps, humanist bold sans, slightly narrow, tight tracking | Open Sans ExtraBold (TBD; alt. Fira Sans Condensed ExtraBold) | Alexandria 800–900 or IBM Plex Sans Arabic Bold (TBD) | the key word(s) of the headline; text inside a highlight box |
| **Italic** | teal (sometimes white), all caps, classic italic serif, lighter, smaller | Source Serif 4 Italic (TBD; alt. Crimson Pro Italic) | Amiri Bold Italic (as kinetic-editorial) or Noto Naskh Arabic slanted (TBD) | the linking or qualifying words of the headline |
| **Light** | white, caps, regular weight of the heavy face | Open Sans Regular | same family, light weight | a small lead-in before a heavy word |
| **Ghost** | the heavy face, huge, white ≈ 7 % | heavy face | heavy face | the word behind the object |
- A headline is 2–3 lines of 1–3 words. Heavy and italic **alternate by line** (italic above or below a heavy line), or sit on one line (light lead-in + heavy word). Line height tight (≈ 1.0).
- **Highlight box:** a teal rectangle (no radius, or ≤ 4 px) behind one heavy word, text in the dark slate; the box may bleed off the frame edge on the reading side.
- **Faces (0.3.0):** heavy **Cairo 800**, light Cairo 500, ghost Cairo 900, caption and UI Cairo 700; italic **Amiri Bold Italic** (Arabic has no true italic; Amiri's slanted naskh plays the italic serif). Files in `assets/fonts/`.
- Vertical sizes (built 0.3.0): heavy 124 px, italic 96 px, light 68 px, ghost 330 px (fit to the width), caption 46 px (× per-token `k`). A line wider than its column shrinks as a whole.
- **Rotated word:** once in a while one word is set along the object's edge at ≈ 60° (a satellite label). At most one per film section.

## 5. Captions
- **Headline + caption line** (decided 2026-12-09, user; meets DECISIONS.md R1):
  - the **headline** (2–3 lines, §4) is the scene's key phrase, the hero type; its words enter on their own onsets;
  - a **caption line** carries the **whole VO**, word-synced: Cairo 700, 46 px, centred at y 1560 (vertical); one chunk per scene phrase, split into balanced parts when wider than the frame − 200 px (no one-word orphans); unspoken words white 32 %, spoken white, the current word light teal. It never repeats the headline at the same size; it is the reading aid, the headline is the design.
- Word entrances (reference): **slide-in with motion blur** from the reading side (≈ 0.15–0.2 s, heavy blur in the first frames); **letter cascade** for one key word (letters drop or tumble in one by one in a wave, ≈ 0.4 s for 8 letters); **box wipe** (the teal box grows from its reading-side edge, ≈ 0.25 s, then the word appears inside).
- Headline exits leave with the scene's transition (§8).

## 5b. Scene design
Defaults to fill a scene spec (§15); the storyboard decides.
- **One idea per scene**, ≈ 4–5 s (reference: 13 scenes in 58 s, ≈ 2.3 words/s).
- **Headline:** the shortest phrase that carries the idea (2–5 words). One **heavy** key word (or two-word group); the linking words in **italic teal**; a word that is the scene's "label" or verdict on a **highlight box** (at most one box per scene).
- **Object:** the noun or metaphor of the idea, centred, its teal part tied to the key word (it lights, fills, flips or spins on that word).
- **Satellites:** 0–2 small teal icons or UI bits near the headline that echo the idea (a question mark for doubt, a timer for time, a checkbox for done); a corner bracket on most scenes (rules below).
- **Ghost word:** the scene's key word (decided 2026-12-09, user), huge and faint behind the object.
- **Side:** the headline sits top, on the reading side, in every scene (pilot, approved; §14 item 6).
- **Rules from the rebuild test (0.7.0; checked on all 13 pilot scenes, exceptions named):**
  - **Italic colour:** italic is **teal** (the role's default). In a three-line head, a time clause («قبل لا …») is **white** (pilot S05, S10).
  - **Light lead-in:** a lead-in line above a key line that already carries an italic word is **light** (Cairo 500, white): pilot S07 «كل ما ينزل» above «لقطة ورا لقطة». Otherwise the lead-in is italic.
  - **Box on a group:** a box over two words is **one token** on the first word that shows both (`show دنتل كلينك`); the second word is not placed. `show` may also drop a leading و (`وزر` → `show زر الحجز`).
  - **Sizes:** a one-word heavy line on top of a three-line head **k 1.25** (فخامة); a single boxed word alone on its line **k 1.2** («سينما»); else k 1 (the headline auto-fits).
  - **Satellites:** 0–2 per scene, from `objects/ui.tsx`, an icon that names the idea (play, equals, close, clock, question, chat, sparkle, wheel + chevrons). **None** when the object already carries its UI bits (pilot S04 pause mark, S07 counter, S08 cards, S13 cards). Default place: far side, **x 900** from the reading edge, **y 640**, **size 86**; a second one 130 px lower at size 66; on the reading side (x 100) when the object fills the far side (S06). UI marks may tilt (`rot −8…−10`).
  - **Corner bracket:** top of the reading side; **none on a three-line head** (S05, S10). Exception decided by the spec: S04.
  - **Object offset:** **dy +60** under a three-line head (S05, S10). Exception decided by the spec: S12 −40 (the bubble sits up under a large boxed word).
- Numbers spoken in words are shown in words in the reference (a style trait); digits for a counter UI bit (TBD).

## 6. Objects / visual vocabulary
Reference objects are 3D renders and halftone photo cut-outs. The system allows code, Icons8 / Ouch through the MCP, and user images; **no AI images** (DECISIONS.md rule 7). What each kind becomes here (to be proven in keyframes):
| Reference kind | Examples (kind only) | How we make it |
|---|---|---|
| **glass / frosted** shapes | overlapping glass discs, a glass tablet, glass cards | **code**: SVG/CSS frosted fills (backdrop blur, white rim, inner highlight), teal glow behind — very close to the reference |
| **glossy silver + teal** props | hourglass, stopwatch, dartboard, calendar pad, phone | **code** pseudo-3D (gradients, rim light, soft shadow) first; **one Icons8 3D set** only for a subject code cannot draw, toned gray in code with the teal glow added as a code overlay (decided 2026-12-09, user; set picked in keyframes) |
| **halftone people** | crowd silhouettes, a person, a head in profile | Icons8 / Ouch art or **user images**, passed through a **halftone + gray + white sticker outline** filter in code; photo-real people need a source from the user |
| **UI bits** | checkbox tiles, progress bar, notification card, play button, line icons | **code** (teal, glow) |
| **teal sphere** | a glowing sphere | code |
- **Treatment rule (all objects):** body in gray / silver / glass; **only the meaningful part is teal and glows**; soft drop shadow down-right on the ground (≈ 30–40 % black, wide blur); many sit on a thin flat **plinth** (a pale slab seen at an angle).
- Halftone: dot or cross-hatch screen at ≈ 4–6 px pitch (at 1080), gray ramp, white 6–8 px outline.
- Decorations: corner brackets, 45° streaks with travelling dots, small floating teal cubes / chips.

## 7. Motion
- **Entrance by transition and object (0.7.0; holds on all 13 pilot scenes):** whip → **drop**; slide → **slide** for a phone, **pop** for a page or bubble card (S05, S12), **rise** for a button (S09); teal wipe → **rise**; mosaic, fly, scatter, zoom → **pop**.
- **Object entrances** (`enter` per scene, built 0.4.0): **drop** (from 70 % of the frame height above, blur 26 → 0 px, 0.42 s ease-out; after a whip), **slide** (in from the top of the reading side along the streaks, blur 20 → 0; after a slide), **rise** (220 px up), **pop** (scale with back-out, 0.4 s). Headline words slide in from the reading start with blur on their onsets (§5).
- **Actions on the word** (system rule): the teal part acts on the word that names it (phone lights, clapper claps, cards snap, pause mark, text piles up, cursor closes / taps, layers come apart, scroll thumb runs, frames change, cards pop, check lights, phone turns, plane lands). An action never fires before **0.3 s** into its scene (the object is still entering): an earlier action word waits (pilot S04, S08). The floor is applied when the spec is written, as a fixed time (`addrAt = 0.3 s`); the pilot keeps its approved S04 pause at 0.35 s and S05 close at 0.245 s on «يسكر» (0.7.0). Checked on the pilot at −0.1 / 0 / +0.1 / +0.2 / +0.4 s: all 16 land on their word.
- **Idle:** objects float ±7 px (sin 1.4 t) and rock ±0.8°; satellites float ±6 px; the grid slides 6 px/s; dots travel along the streaks; the ghost word drifts ±10 px.
- **Satellites** pop in with back-out from 0.35 s, 0.12 s apart; the bracket grows from its corner at 0.15 s.
- Easing: fast-out (cubic / back) for entrances; transitions ease in-out.

## 8. Transitions
Measured on `references/transitions-*.png`, built in `TealFilm.tsx` (0.4.0). Window = the change starts `lead` before the next scene's first word and lasts `dur` (`TT`).
| Kind | What happens (built) | lead / dur (s) |
|---|---|---|
| **whip** | old scene flies out towards the reading side with blur; the new object drops in | 0.10 / 0.24 |
| **slide** | old scene slides out down the far side along the streaks, blurring and fading; the new object slides in from the top of the reading side | 0.18 / 0.36 |
| **tealWipe** | a long teal chevron band (with a lighter leading band) sweeps across in the reading direction and covers the frame at the change; then a **grid flash** (grid brightens to ≈ 35 % and settles in 0.5 s) | 0.30 / 0.62 |
| **mosaic** | teal blocks (6 × 10 vertical, 10 × 6 horizontal, three tones) fill the frame in a stepped order before the change and clear in another order after | 0.22 / 0.48 |
| **zoom** | camera dives into the old scene's object (scale to 4.2×, blur, fade); the new scene fades up from 92 % | 0.32 / 0.62 |
| **fly** | old scene rushes past the camera (scale 2.2×, blur, fade) while glass and teal chips fly past | 0.24 / 0.48 |
| **scatter** | old scene breaks into four quarters that fly apart, turning and blurring | 0.30 / 0.56 |
| **end dive** | 0.25 s after the last word the camera pushes in (5×, blur) while a teal sphere grows from the centre until it fills the frame | 1.0 s |
| textWhip | (reference: giant words whip across) not built yet; falls back to whip | — |
- **Rule:** the big graphic kinds (**tealWipe, mosaic, zoom**) open a **chapter**; inside a chapter **whip, slide, fly, scatter** are mixed, never the same kind three times in a row. The storyboard names the kind per scene.
- The wipes are drawn over everything, the caption line included.

## 9. Timing & sync
- **Scene clock (0.7.0):** a scene's times count from its first word's onset; the **first scene counts from 0**, not from its first word (pilot S01 open at 1.61 s = the onset of «يفتح»).
- Word onsets from the system timing tools (`tools/timing.sh`). Headline words enter on their onsets; scene changes on the first word of the next phrase.
- Reference pace: ≈ 2.3 words/s, ≈ 4.5 s per scene, ≈ 1 s pauses between phrases (transitions use the pause).
- **Tail:** the end dive starts 0.25 s after the last word ends and fills the frame in 1.0 s; the film ends ≈ 1.5 s after the last word (pilot: 40.50 → 42.0 s).

## 10. Camera
- This style **has a camera** (unlike `kinetic-editorial`): every scene pushes in slowly (scale 1 → 1.035 over its first 5 s, ease in-out); the zoom and fly transitions dive at the object (origin at the object centre); the end dive pushes into the final sphere. Built as a scale of the scene layer; the ground stays put (parallax: the grid moves less than the scene).

## 11. Sound
- Reference (measured, not adopted): VO + a **continuous music bed** with a heavy low end (< 150 Hz ≈ −21 dB RMS), speech gaps only ≈ 3 dB under speech, integrated **−14.3 LUFS**, LRA 3 LU.
- **SFX only, no music** (user, 2026-12-09: chose "music bed + SFX" at 0.2.0, then after hearing sound draft v01: "remove the music and reduce the sfx volume"). Whooshes on transitions, small UI sounds on actions, a whoosh + impact on the end dive. The style owns the rules (`components/sfx.ts`), the video owns the sounds (DECISIONS.md, Soundza per video, `videos/<slug>/sfx/` with manifest + licence).
- **Roles and timing** (the style decides when; the video's `film.sound` maps roles to sounds; a list rotates; a missing role stays silent):
  | Role | When (hit) |
  |---|---|
  | `cut.whip`, `cut.slide`, `cut.fly`, `cut.scatter` | where the move is fastest: T − lead + dur / 2 (`TT`, §8) |
  | `cut.tealWipe` | T (the band covers the frame): a big low cinematic whoosh |
  | `cut.mosaic` | T: a stuttering **digital glitch**, not a whoosh (the blocks step) |
  | `cut.zoom` | T + 0.05: a reverse boom swell that ends on the dive (`skip` shortens it) |
  | `obj.drop` | T + 0.32 when the object drops in (only drops sound; rise / pop / slide entrances stay silent) |
  | object actions | `ACTIONS` per object, from `object.at`: light (shimmer), clap (wood), snap (card), tick, click, drop (thump), layers, shutter, pop, tap, check (ding), key ×5, send, fly |
  | `end.whoosh`, `end.hit` | 0.35 s before / when the sphere covers the frame (last word end + 0.87 s): an impact with a short riser |
- A sound is placed by its **peak** (`tools/sfx_peaks.py`): the file starts at hit − peak (+ `skip`). Checked on the pilot by onsets in the SFX stem: all 50 cues within ±50 ms of their hit.
- **Sound brief per role (0.7.0; the pilot's kit, gains before `SFX_LEVEL`; a new video copies the pilot's `sfx/` and keeps these unless its sound review says otherwise):**
  | Role | Sound | Gain |
  |---|---|---|
  | `cut.whip` | two short high swishes, rotating | 0.4 |
  | `cut.slide` | a fast swish, then a metal skimmer whoosh, rotating | 0.45 / 0.6 |
  | `cut.fly` | a space swoosh (fly-by) | 0.45 |
  | `cut.scatter` | a double whoosh | 0.6 |
  | `cut.tealWipe` | a big low cinematic whoosh | 0.6 |
  | `cut.mosaic` | a stuttering digital glitch | 0.6 |
  | `cut.zoom` | a reverse boom whoosh, `skip` 1.3 s | 0.5 |
  | `obj.drop`, `drop` | a bright soft thump | 0.2 |
  | `end.whoosh` / `end.hit` | the fast swish of `cut.slide` / a cinematic impact | 0.45 / 0.7 |
  | `light` | a glassy shimmer, cut at 1.2 s | 0.4 |
  | `clap` / `snap` | a wood hit / a card dealt | 0.6 / 0.8 |
  | `tick` / `click` | a button tick / a soft UI click | 0.5 / 0.35 |
  | `layers`, `fly` | the space swoosh | 0.45 |
  | `shutter` | a camera shutter | 0.35 |
  | `pop` | two pops, rotating | 0.3 |
  | `tap` / `check` | a bubble tap / a metal ding | 0.42 / 0.28 |
  | `key` / `send` | a keystroke / a short chat blip | 0.7 / 0.42 |
- **Levels:** `SFX_LEVEL` **0.25** × the video's gains (0.5 in draft v01, halved on the user's request). The SFX stem sits ≈ **14 dB under the VO** (pilot: SFX −36.4 vs VO −22.3 LUFS) and VO + SFX adds **< 0.1 LU** to the VO alone. Tune only the balance between roles in the video's gains; never raise them to undo the style level. Whooshes and the clap sit ≈ 6–8 dB over UI ticks; ticks and keys low (≈ −31 dB peaks in the stem). Density: ≈ 1.2 cues / s on the pilot, every one on a change, an action word or the dive.
- **Check stems:** each video adds the variants `sfx` and `vo` (`defineVideo({variants})`); render them `--codec=wav`, mix with ffmpeg `amix=normalize=0`, measure with `ebur128`, and check every cue's onset in the SFX stem against its hit.
- The whole mix fades over the film's last 0.3 s (no cut-off tail).
- Master: `python3 tools/master.py` → −14 LUFS, ≤ −1 dBTP.

## 12. Components
| File | What it holds |
|---|---|
| `index.tsx` | engine entry `defineStyle({name: 'teal-noir', fps: 30, formats, Component})` |
| `components/tokens.ts` | colour roles (`C`), type roles (`FACE`), sizes (`SIZE`), default colour per role |
| `components/fonts.ts` | bundled Cairo 500/700/800/900 + Amiri Bold Italic, `useTealFonts` |
| `components/Ground.tsx` | lit charcoal gradient, 125 px grid (slow drift; `flash` for the grid flash), 45° streaks with travelling dots, one fat translucent bar, vignette |
| `components/Type.tsx` | `Headline` (heavy / italic / light tokens, teal box, slide-in with blur on the onset, auto-fit), `captionChunks` + `CaptionLine`, `GhostWord`, `Bracket` |
| `components/TealFilm.tsx` | scene layer (camera push-in, ghost, object entrance + idle drift, satellites, bracket, headline), transitions (`TT` windows, `TealWipe`, `Mosaic`, scatter, fly chips), grid flash, end dive, caption line, VO, SFX cues |
| `components/sfx.ts` | sound rules: roles, `cutHit`, `ACTIONS`, `planTCues`, `SFX_LEVEL` (§11) |
| `components/objects/index.tsx` | shared parts (defs, shadow, phone, clinic site, cursor, ripple) and the keyframe objects `phoneOpen`, `pageClose`, `siteLayers`, `bookButton`, `commentBubble` |
| `components/objects/more.tsx` | motion-phase objects `cinemaPhone`, `sameSites`, `staticPage`, `shotByShot`, `contactCards`, `trustBadge`, `phoneSphere`, `shareSend` |
| `components/objects/registry.ts` | `OBJECTS`: object name → component |
| `components/objects/ui.tsx` | satellite icons (close, question, play, pause, wheel, chevrons, check, clock, chat, pin, handset, share, sparkle, caret, equals) with glow and pop |
| `components/specs.ts` | `fromSpecs(scenes.gen.json)`: scene specs → `TScene[]`, colour names → `C` tokens (0.7.0) |
| `tools/specs.mjs` | storyboard `## Scene specs` + `timing/captions.json` → `scenes.gen.json` (§15; the film is built from the specs, never retyped) |
| `tools/scene-frames.mjs` | one still per scene for the keyframe stage (`S01:99 S02:193 …`) |
| `templates/film.ts` | the film scaffold `tools/new-video.mjs` copies: loads `scenes.gen.json`, sound book after the sound stage, `sfx` / `vo` stem variants |

## 13. Pitfalls
- From the reference: the giant ghost word in the reference is the creator's own branding; never copy it (DECISIONS.md: copy motion language, not brand assets).
- From earlier styles: keep the storyboard's scene specs as the contract; auto-fit every line; mirror everything with a side in RTL (blocks, brackets, push / slide directions, rotated words).
- SVG `<text>` with `direction="rtl"` and `text-anchor="end"` put Arabic on the wrong side of its anchor (it overlapped the logo); leave `direction` off and anchor with `end`.
- A long scene phrase split greedily left a one-word caption chunk; captions split into balanced parts.
- A scrolled site must keep its header on top (the scroll pushed the name under the phone's notch).
- Wipes drawn under the caption line left the caption floating on the teal; overlays go last.
- An end-dive sphere eased out appeared big in one frame; it eases in-out.
- More as the pilot runs.

## 14. Open choices
1. ~~Captions vs key phrases~~ → headline + full caption line (2026-12-09, user).
2. ~~Complex 3D objects~~ → code first, one Icons8 3D set toned gray + teal for gaps (2026-12-09, user).
3. ~~Ghost word~~ → the scene's key word (2026-12-09, user).
4. ~~Sound~~ → music bed + SFX (2026-12-09, user); changed to **SFX only** after sound draft v01 (2026-12-09, user).
5. ~~Faces~~ → Arabic: Cairo + Amiri Bold Italic (keyframes, 2026-12-09). Latin is not picked yet: the first LTR video picks it and is checked like a new direction.
6. ~~Which side~~ → the headline stays on the reading side, top (pilot, approved); the §5b "alternate sides" idea was not used.

## 15. Storyboard template (0.7.0)
`storyboard.md` = a table (one row per scene: start, VO, headline lines + roles, object · action on the word, ghost, satellites, transition in, muted read, keyframe) **plus** a `## Scene specs` section with one fenced block. That block is the **contract** (DECISIONS.md): `node styles/teal-noir/tools/specs.mjs <videoDir>` turns it into `scenes.gen.json`, and `film.ts` (from `templates/film.ts`) loads it with `fromSpecs`. Never retype scenes in `film.ts`. Specs are written from the §5b / §7 / §9 rules when the storyboard is made and corrected at the keyframe review.

Grammar (one scene = a header line + indented lines):
```
S<id> first <word index> · <transition> · ghost <word>[ · bracket none|bottom]
  head: <tokens> / <tokens>[ / <tokens>]
  object: <name> · enter <drop|rise|pop|slide>[ · dy <px>] · <param> = <word>[ +0.10 s| end][, <param> = 0.35 s, ...]
  sats: <icon> <x>,<y>[ size <n>][ rot <deg>][; <icon> ...]
```
- `<word index>` = caption index of the scene's first spoken word (`timing/captions.json`). Transitions: `whip`, `slide`, `tealWipe`, `mosaic`, `zoom`, `fly`, `scatter` (the first scene's draws nothing).
- Tokens = the spoken words in reading order as in the caption track; a final `.` `،` `:` `؟` and «» may be left off; `/` breaks a line; a word left out is not placed. Attributes in brackets, comma-separated: `heavy`, `italic` (default), `light`, `white` or a colour name from `tokens.ts` `C`, `k 1.25`, `box`, `show <text>`.
- `ghost <word>` = the first match from the scene's first word.
- Actions: `<param> = <word>` = that word's onset on the scene clock (§9), `<word>#2` its second match in the scene; `+0.10 s` / `-0.10 s` shifts it; `end` = the word's end; `<param> = 0.35 s` is a fixed time. The tool does not apply the 0.3 s floor (§7): the spec writes it. Param names are the object's own (`objects/`).
- `sats:` icon names from `objects/ui.tsx`; `x` from the reading-side edge, `y` from the top, in vertical frame units (§2). No `sats:` line = none.
- The film lasts until the last word's end + 1.5 s (§9).

Example (pilot S05):
```
S05 first 22 · slide · ghost يسكر · bracket none
  head: يسكر(heavy, box) الصفحة(heavy) / قبل(white) لا(white) يوصل(white) / لزر الحجز
  object: pageClose · enter pop · dy 60 · closeAt = يسكر, dimAt = الحجز
  sats: close 900,640 size 80 rot -10
```
