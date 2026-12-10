---
name: lowpoly-diorama
version: 0.8.0
status: approved (2026-12-11): storyboard, keyframes, motion, sound, finals and the second test (rebuild run 2 on 0.7.0) approved by the user
render_gl: angle                 # 3D (three.js): every render passes --gl=angle (stills: GL=angle)
orientations: [vertical, horizontal]
text_directions: [rtl]           # reference is Arabic (RTL); nothing rendered with captions yet
source_reference: user's reference reel (Instagram, 44.8 s, 1080×1920, 30 fps, Algerian Arabic VO + music bed, −14.1 LUFS); frame sheets in references/
---

# Lowpoly Diorama

> Draft written from the analysis of the user's reference reel (2026-12-10). The reel itself is not stored in the style: a study copy sits in `videos/_refs/lowpoly-diorama/` (git-ignored, never shipped); `references/` holds frame sheets for study only: `frames-1s.png` (one frame a second), `hero-frames-1/2.png` (full-size stills), `camera-0-20s.png` (2 fps over the first 20 s: the continuous camera path), `transitions-1/2.png` (0.1 s strips around the 8 detected cuts), `captions.png` + `caption-reveal.png` (caption band crops, 1 frame steps), `font-compare.png` (the reel's caption against local faces).
> We adopt the **style** (a low-poly 3D world, a story camera, word-built captions with meaning colours, notification cards, the white end card), never the reference's script, wording, scenes or branding (DECISIONS.md). The pilot uses a **new script for one of the user's own brands** (user's choice, 2026-12-10).
> Sections marked **TBD** are decided during the pilot (storyboard → keyframes → motion → sound). Measurements marked ≈ are read from 1080 px frames.

## Changelog
- 0.8.0 (2026-12-11): **approved** (user: "Approve second test"). The pilot's `film.ts` now loads its scene specs (`fromSpecs`; Check A: identical frames), `tools/scene-frames.mjs` (one still per shot), `render_gl: angle` in the front matter; shipped in the plugin with the 3D packages and the pilot as the worked example.
- 0.7.1-draft (2026-12-11): rebuild run 2 corrections (after the run, no run 3): counter flip times, typing / reply / sign-flip words, travelling-card timing, sitting on the word before the seat's word, the 13 questions rule, end-card chips ≤ 3 words taken from the line's noun phrase.
- 0.7.0-draft (2026-12-11): **rebuild run 1 gaps fixed** (user: "continue where you stop" after the report's proposed fixes). Scene specs are now the contract (§15): a JSON block in `storyboard.md`, `tools/specs.mjs` → `scenes.gen.json`, `fromSpecs` (`components/specs.tsx`) builds the shots; `templates/film.ts` (so `tools/new-video.mjs` works). §10 camera presets with tested keys; §12 anchors with numbers; §7 counter both ways; §8 storyboard words → transitions; §5b end-card chips; §9 film length; §11 sounds per action. Check A: the pilot's specs render the pilot's frames.
- 0.6.0-draft (2026-12-10): **final 1080p**. Sound v01 approved (user). Horizontal split screen: cards keep their panel (`place` in `LowpolyFilm`, `Card.x`); 24 horizontal stills checked; vertical K2 / K5 pixel-identical. Finals vertical + horizontal mastered.
- 0.5.0-draft (2026-12-10): **sound draft v01**. Motion v01 approved (user). Sound = **SFX only** (user's choice, open choice 4 settled). `components/sfx.ts`: roles and when they sound (transitions from `Shot.in`, notification cards, end-card glow, story actions from `film.cues`), `SFX_LEVEL` 0.25, placement by peak; the engine plays the cues. Pilot sound book `videos/2026-12-10-clinic-night-message/sfx/` (18 Soundza sounds: 4 new, 14 from earlier kits; 5 are AI-tagged). Stem variants `sfx` / `vo`.
- 0.4.0-draft (2026-12-10): **motion draft v01**. Horizontal keyframes approved (user). Transitions built in the engine (§8: `in: {kind}` per shot, fixed lengths `DUR`), split screen (`panels`), idle camera drift after the last key (§10, `DRIFT`), notification cards that travel and shrink into a phone (`to`). New props (`components/props.tsx`): unread badge, floating chat bubble, door tag, clinic website screen, desk calendar with page flips, gift box, price sign, shatter shards. Clinic sign turns over to a second label (`signFlip`); `HandPhone` shows any screen. 13 framing fixes from frame strips (§13). Caption onsets can be re-timed per word (`RETIME` in the pilot's `shots.tsx`).
- 0.3.0-draft (2026-12-10): **vertical keyframes v01 approved** (user). Horizontal layout built (H1, H5): type and UI scale 0.8 × on the short side; caption band top 88 px, up to 1360 px wide; cards keep their place as a share of the height; camera keeps the shot's keys with fov × 0.85 (`H_FOV`); end card in two columns (text on the reading side, product on the far side). Vertical stills pixel-identical.
- 0.2.0-draft (2026-12-10): **engine + vertical keyframes v01**. Pilot storyboard v1 approved (user: "Approve as proposed"): new **morning** look (§3), clinic sign «عيادتك», end card with a button only, prices in د.ك. Built: `fonts.ts` (Cairo 500–900, the film waits for them), `tex.ts` (canvas textures for signs and screens, §4 open choice 3 settled), `World.tsx` (kit: two-joint arms, sit pose, pose presets, phone, clock, env palettes), `sets.tsx` (street with two clinics, our clinic inside, Sara's room, chat screen, hand + phone, rings, halo), `overlay.tsx` (captions, notification card), `EndCard.tsx`, `LowpolyFilm.tsx` (shots, camera keys, layers). Night grade lifted (hemisphere 1.6). `tools/render-keyframes.mjs` takes `GL=angle` and `SCALE`. Keyframes `videos/2026-12-10-clinic-night-message/keyframes/v01/` K1–K5.
- 0.1.0-draft (2026-12-10): created from the reference analysis. Identity (low-poly 3D diorama, night street + warm interiors, blocky figures), story camera, captions (centred top band, word build, yellow / coral / green meaning colours), notification cards, split screen, end card, music bed measured. 3D engine chosen and proven: three.js through `@remotion/three` + `@react-three/fiber` (spike `components/Spike.tsx`, `World.tsx`, stills in `videos/_checks/lowpoly-spike/keyframes/`). Face picked by comparison: Cairo. No film engine yet.

## 1. Identity
- **A small low-poly 3D world, told like a story.** Everything is built from boxes, prisms and faceted spheres with **flat shading** (every face one tone, no textures, no outlines): a night street with shops, interiors, living rooms, props. It reads like a toy diorama or a casual mobile game.
- **Blocky people.** Box torso, box limbs, a box head with two dot eyes, faceted (icosahedron) hair or a block beard; no mouth, no fingers. Height ≈ 1.8 units. Skin one warm tone (`#E8B98A`); clothes in flat muted colours. They walk (legs and arms swing), sit, hold a phone, raise an arm, turn their head.
- **Light tells the story.** The street is **night blue** (sky, a backdrop of box buildings with a few lit windows); interiors glow **warm** (amber / peach) or **cool** (teal) through glass fronts. A coloured **ring on the ground** marks who or where the story is about (red = the problem, green = the good place, white = the hero).
- **One camera, mostly continuous.** The camera flies through the world like a film: wide street → push to a shop front → follow a walker → fly through a door → over-the-shoulder at a counter → reverse to a face → pull back to the street. Cuts are rare and come at chapter changes.
- **Story beats are UI on top of the 3D:** cream **notification cards** pop over the scene, a phone screen shows a **wallet card / QR**, a **radius dome** (wireframe half-sphere with rings) shows "near the shop", a page-flip **counter** shows days passing, glass **shatters** for "no app".
- **Captions** sit in a band at the top, centred, built word by word in a heavy rounded Arabic face, white with one or two words in a **meaning colour** (yellow, coral, green).
- **Ends on a flat white 2D end card**: headline, category chips, the product (card mock-up), an accent button, the URL.
- **What it is not:** not flat 2D illustration (that is `pictogram-motion`), not typography-led (`kinetic-editorial`), not dark-tech product shots (`teal-noir`); not realistic 3D (no PBR, no textures, no smooth skin); no AI-generated images (everything is built in code, DECISIONS.md #7).

## 2. Formats
| | Vertical 1080×1920 (reference) | Horizontal 1920×1080 |
|---|---|---|
| Caption band | centred, from y 200, max width 820 px, Cairo 800 72 px, up to 2 lines, line height 1.28 (built 0.2.0) | centred, from y 88, max width 1360 px, 58 px (0.8 ×) (built 0.3.0) |
| 3D frame | full bleed; the subject sits in the middle third (y ≈ 600–1500); the top 18 % is kept quiet (sky, wall) for the caption | full bleed; the same camera keys, fov × 0.85: same subject height, the set opens up on both sides (H1 shows both clinics) |
| Notification card | centred, 820 px wide, sender line + message (built 0.2.0); y per shot (pilot 1260, 420) | centred, 0.8 ×, same share of the height |
| Split screen | panels stack top → bottom, equal heights, 3 px ink seams, each its own env + camera (pilot: 2 panels, built 0.4.0) | panels run right → left (reading side first), equal widths; a card keeps its **panel**: it moves to that panel's centre at the same share of the panel's height, and a travelling card crosses between panels (built 0.6.0) |
| End card | white ground, one centred column: headline y 230, chips y 500, product (phone) y 680, brand y 1450, button y 1560, foot y 1720 (built 0.2.0) | two columns: text column x 1010–1810 (headline y 190, chips 470, brand 640, button 750, foot 900); product phone centred x 580, from y 175 (built 0.3.0) |
| Margins | ≈ 130 px sides for the caption band | ≈ 360 px |
- Camera: perspective, **vertical fov ≈ 50°** in vertical; horizontal keeps each shot's keys with fov × 0.85 (`H_FOV`). Spike: wide street at (0, 12, 24) looking at (0, 0.6, −2) shows two 5-unit shops with room around.
- Frame rate: reference 30 fps; the system renders 30 fps.

## 3. Colour
| Role | Colour (≈ measured / spike) | Replaceable? | Where |
|---|---|---|---|
| night sky | `#22304A` → `#2E3E5C` | locked | sky, fog colour |
| city backdrop | `#2A3852`, `#33435F`, lit windows `#F2C46B` | locked | box buildings behind the street |
| asphalt / sidewalk | `#2B3140` / `#565C68`, lane marks `#C9CED8` | locked | street |
| warm interior | `#F3B47A` wall + warm point light `#FFD3A0` | locked | the "old way" shop, homes |
| cool interior | `#9FD9D2` / teal body `#2F5E6B` | **brand-replaceable** (the good place takes the brand hue) | the shop that uses the product |
| skin | `#E8B98A` | locked | every figure |
| caption text | `#FFFFFF` + soft drop shadow (0 4 px 8 px, black 45 %) | locked | captions |
| **subject / place** (yellow) | `#F2CC48` | locked | the word naming who or where (the barber, home, birthday) |
| **problem / negation** (coral) | `#FA7656` | locked | the pain word (steal, download, two weeks gone, no app) |
| **benefit** (green) | `#3CD678` | **brand-replaceable** if the brand has a green-ish accent, else locked | the product's win (offer, wallet, message, back) |
| notification card | `#FFF6DC` cream, text `#1E2330`, edge `#1E2330` 3 px bottom shadow | locked | notification cards |
| end card | ground `#FDFDFD`, headline `#1E2330`, accent `#F05A00` | **accent brand-replaceable** | end card button, second headline line, chips outline |
| ground rings | red `#E2524A`, green `#3CD678`, white | locked | ground markers |
| **morning** sky / light | sky `#9CC3E6` → `#F4D9BC`; hemisphere `#FFF4E2` / `#9AA0AE` 1.35; low warm sun `#FFE2B8` from the front right; city windows off; street `#5D6472`, sidewalk `#9CA1AA` | locked | added for the pilot (the reference is night only): time jumps to the next morning (`ENV.morning` in `World.tsx`) |
| night (as built) | sky `#22304C` → `#3A4E76`; hemisphere `#C2D0F0` / `#4A5470` 1.6; moon light `#C9D5F4` 0.75; fog `#2E3C5E` 28–80 | locked | lifted so shadows stay blue, never black (§14.2) |
- **Contrast guard:** caption colours are only used on words over the quiet top band; if a brand colour replaces green or the end-card accent and fails 4.5:1 against its ground, fall back to the style colour.
- **Colour meaning rule** (every coloured word of the reel listed from the 1 fps caption band, 2026-12-10: ≈ 22 yellow, 7 coral, 9 green):
  - **yellow = the default key word**: the subject, the place, the story beat, the hook (الحفّاف، الثّاني، الدار، عيد، نوتيفيكاسيون، لاكارط فيديليتي، قريب، كيفاش؟، والعجيب؟). Most coloured words are yellow.
  - **coral = loss or problem**: what goes wrong or what the product removes (يسرقلو، الكليون (the client being taken)، يتيليشارجي، أبليكاسيون، والو، زوج سمانات).
  - **green = gain**: what the product brings (التحفيفة، عرض، يحفّف، الواليت، تيليفونو، ميساج، يرجّعو، عرض سبيسيال).
  - Exceptions in the reel: في الإشهار (money wasted) and تكسار الراس (the hassle removed) are yellow, not coral. One to three coloured words per line; the rest white.
  - **Opener colour (seen 5 times):** when a group starts with a lone word on the line, that word shows coloured (كان، عند، سكانى، إذا، يلحقو) and turns white when the group's key word arrives (كان → كان عند باب **الحفّاف الأوّل**). Not always (بدّل stays yellow). Whether to copy this: TBD at motion.
- Grade: the reference is soft and slightly lifted (shadows never black, ≈ `#1A2230` darkest). The spike is darker and more saturated: TBD at keyframes (tone mapping, hemisphere light level).

## 4. Typography
- **One face: Cairo** (OFL, `@fontsource/cairo`), weight **800** for captions (900 as an option if a frame needs more weight). Picked by comparison against the reel's caption (`references/font-compare.png`): closest local match in shape and weight; Alexandria 800 is wider, Lalezar too condensed.
- Captions: ≈ 72 px in vertical (glyph body ≈ 48 px), line height 1.25; horizontal 0.8 × (TBD).
- Notification card: Cairo 700 ≈ 30 px message; app header line Cairo 500 ≈ 18 px, gray, with a small accent dot.
- End card: headline Cairo 800 ≈ 66 px, two lines (second line in the accent); chips Cairo 600 ≈ 22 px; button Cairo 700 ≈ 28 px white on accent.
- Type inside the 3D world (shop signs, phone screens, chat) is drawn into **canvas textures** (`tex.ts`) after the fonts load, shown on unlit planes (`Panel`): sharp at any distance, Arabic shaped by the browser. Sign 1024 × 192 px, chat screen 720 × 1440 px.
- Latin words in a caption (brand name, "Wallet") use Cairo's Latin glyphs.

## 5. Captions
- **Full, word-synced captions** of the whole VO (DECISIONS.md), as in the reference.
- **Build:** words appear one by one on their onset, in reading order, onto the current line group; each new word fades in over ≈ 4 frames (0.13 s) with a short **vertical smear** (a 6–10 px downward blur trail, `caption-reveal.png`). Words already shown stay still.
- **Groups:** a group is one phrase (≈ 3–7 words, ≤ 2 lines). When the next phrase starts, the whole group **cross-dissolves out** (≈ 4 frames, slight blur) while the first word of the next group arrives. Groups break on the VO's pauses and on punctuation.
- **Colours** by the meaning rule (§3), chosen per word in the storyboard spec; the opener colour (§3) is TBD.
- Position: §2 caption band; the band never moves with the camera.
- No box, no plate behind the text: the drop shadow and the quiet top of the frame carry legibility.

## 5b. Scene design
Defaults that fill a scene's spec (the storyboard's scene specs decide):
- **One idea = one shot.** A shot is a camera move inside one set (street, shop interior, counter, home, phone close-up). The subject of the spoken idea is framed in the middle third.
- **Set reuse:** the film is built from a few sets (≈ 3–5) visited more than once; returning to the wide street marks a chapter turn (as the reference returns to it at "كيفاش؟").
- **Ground ring** under the figure or shop the line is about; colour from the meaning rule.
- **Notification card** whenever the VO says a message / offer / reminder arrives; it pops in on that word and stays ≥ 1.5 s.
- **Split screen 2 × 2** when the VO lists people or places at the same time ("even at home…"), one figure per panel.
- **Phone close-up** for the product moment (scan, wallet, card), shot over the hand with a thumb box.
- **Counter / calendar** object for time ("more than two weeks").
- **End card text** (0.7.0): headline = the call-to-action line split at its comma (second part in the accent); **chips** = one per feature line of the script, ≤ 3 words, in the script's order, the offer line excluded; for a line longer than 3 words, the feature's noun + its key fact, rewritten short if needed («واتساب ٢٤ ساعة»، «جاهز بيوم واحد») (pilot: «موقع باسم عيادتك»، «المريض يحجز بروحه»، «واتساب ٢٤ ساعة»، «جاهز بيوم واحد»); **foot** = the offer line (price · deadline); **button** = the call's verb («دز مسج»); site name = the place word the story uses.
- **Shatter** for "no app / no hassle" (an app-store tile or phone screen breaks into prisms).
- **End card** for the call to action (always the last scene, 2D, white).

## 6. Objects / visual vocabulary
- **Source: code only.** Every 3D object is three.js primitives (`boxGeometry`, `cylinderGeometry`, `coneGeometry`, `icosahedronGeometry` detail 0–1) with `meshStandardMaterial flatShading`, roughness ≈ 0.9, no metalness, no textures except text/UI planes. No downloaded models, no Icons8 inside the 3D (Icons8 icons are allowed on 2D UI cards and the end card).
- Story props (`components/props.tsx`, 0.4.0): `Badge` (red unread count, pops and pulses), `Bubble3D` (white chat bubble facing the camera, optional green check, pops), `DoorTag` («مسكر», swings), `siteDraw` (clinic website screen: header, hero, six time slots, book button, booked state), `DeskCalendar` (page flips over the top, 0.18 s each, last page can be circled), `GiftBox` (slides in), `PriceSign` (stands on the desk, rises with a back-ease; old price struck through), `Shards` (≈ 22 tetrahedra burst and fall in ≈ 1 s, seeded).
- Kit (`components/World.tsx`, grows per pilot): `B` (box), `Facet` (faceted sphere), `Figure` (blocky person with walk cycle), `Shop` (glass front, sign, lit interior), `City` (backdrop), `Street`, `Plant`. To build: interior set (counter, chairs, barber pole, mirror), home set (sofa, window, table), phone (screen plane with UI), QR stand, notification card (HTML overlay), radius dome (wire half-sphere + rings), page-flip counter, cake + party hat + balloons, shatter (prism shards), car.
- **UI on screens** (phone, wallet card, QR) is 2D, drawn with React/SVG into a canvas texture or overlaid in screen space and pinned to the object.
- The product and brand logo appear only on UI (phone screens, cards, a small logo tag in the scene, the end card), from the brand kit (`brands/<app>/`).
- People: each figure has a fixed outfit through the film (the hero customer keeps the same shirt, hair and colour ring), so the muted viewer can follow them.

## 7. Motion
- **Figures:** walk = leg/arm swing ≈ 2.8 steps/s, ≈ 1.4 units/s; turns ≈ 0.4 s; sit / stand ≈ 0.5 s; arm raise on the action word. Idle: small breathing bob (≈ 1 %) and an occasional head turn.
- **Notification card:** pops on its word: scale 0.85 → 1.0 with a soft overshoot over ≈ 6 frames, plus a 10 px rise; leaves by fading with a blur (≈ 4 frames).
- **Rings:** grow from 0 to full radius in ≈ 8 frames, then pulse slowly.
- **Radius dome:** wireframe rises from the ground over ≈ 12 frames on the word ("near").
- **Counter:** a page flips per number (≈ 5 frames each), numbers speed up (1, 2, 3, 4, 6 … 14). It counts **towards the number the VO lands on**: up for "more than two weeks", **down** for "in one day" (pilot 14: ٥ → ١; the first three flips 0.3 s apart ending 0.15 s before the word before the number («بيوم»), the last flip 0.2 s before the number's word («واحد»)). A change of date ("until the end of December") is one flip on the date word, 0.1 s early.
- **Shatter:** the tile cracks on the word, shards fly and fall with gravity over ≈ 0.8 s.
- **Action word:** every action lands on the onset of the word that names it (DECISIONS.md), lead ≈ 0.05 s (TBD in the motion phase).
- Easing: cubic in-out for the camera, overshoot for pops, linear for walks.

## 8. Transitions
Measured from the 8 detected cuts and the 2 fps camera sheet:
| Kind | Reference | Use |
|---|---|---|
| **camera move** (no cut) | 0–18 s is one continuous shot: street → shop front → follow → door fly-through → counter → face → pull back | default between ideas in the same world |
| **fly-through** | the camera passes through a glass door into the interior (≈ 0.5 s) | street → interior |
| **hard cut** | 18.8 s (split screen → street), 33.2 s, 35.4 s, 38.6 s | chapter change, new set |
| **soft dissolve** | 20.4 s (≈ 0.3 s, the frame washes lighter, then the new shot) | flashback / "it started at…" |
| **split wipe** | 16.7 s: the street slides away as the 2 × 2 panels slide in | list of places at once |
| **cut to white** | 41.6 s: one white frame, then the end card builds (headline, product slides up and resolves) | end card |
- Rule: stay in one continuous camera move while the VO stays in one set; cut when the set changes and the move would take longer than ≈ 0.6 s; dissolve only for a time jump.
- **Built (0.4.0)**, a shot's `in: {kind}` (default `cut`), lengths in `DUR`:
  - `fly`: the outgoing shot pushes 60 % of the way to its look point over the last **0.3 s** (ease-in, blur to 10 px, white wash to 45 %); the new shot lands from 30 % behind its first key over **0.4 s** (ease-out, blur and wash fall to 0). Use for set changes inside one idea (room → clinic, street → phone).
  - `dissolve`: **0.4 s** cross-fade, a warm white wash peaking at 35 % in the middle. Time jumps only (night → morning).
  - `split`: the panels slide in from the frame edges over **0.4 s** (ease-out) over the held previous shot; panels stack top → bottom in vertical, right → left in horizontal, 3 px ink seams.
  - `white`: the last **0.15 s** of the shot fades to white, then the end card builds.
  - A **move** is not a transition: the next shot's first camera key repeats the last key of the shot before.
- **Storyboard words → engine** (0.7.0): the table's "Transition in" column uses only these words, and each spec writes the engine's:
  | Storyboard | Spec (`in`) | Note |
  |---|---|---|
  | cut, cut to a new set | (none) | |
  | move, crane, continuous | (none) + first key = the last key before | one set only; a move cannot change night ↔ morning |
  | fly, fly-out, fly-through | `fly` | "fly-out" (back out through a glass) is a fly |
  | dissolve, time jump | `dissolve` | the only way to change env inside a scene; a "continuous" move that crosses a time jump becomes two shots (pilot 09a / 09b) |
  | split, split wipe | `split` | panels; leaving a split is a cut ("panels collapse" = cut to one panel's camera) |
  | cut to white | `white` | the end card only |
- **Env:** every shot names `night` or `morning`; a shot after a time jump keeps that env until the next dissolve (pilot: 13 night, 14 → morning by dissolve).

## 9. Timing & sync
- Reference pace ≈ 2.7 words/s (≈ 115 words in 43 s), shots ≈ 2–4 s each.
- Scene starts on the onset of its first word; camera moves start ≈ 0.2 s before the word that needs the new framing and settle on it.
- **Film length (0.7.0):** the last word's end + `tail` 0.5 s (end card holds), or a fixed `durationSec` = the VO file's length when the file runs longer (pilot 57.05 s). Shot clocks are absolute seconds from 0 (shot 01 starts at word 0's onset, 0.00).

## 10. Camera
- One perspective camera; position and look-at keyframed per shot (`Cam` in the spike). Moves: **dolly / push-in** (most), **truck** (follow a walker), **orbit** (small, ≈ 10–15°, on reveals), **pull-back** (chapter returns), **over-the-shoulder** then **reverse** (dialogue at the counter), **fly-through** (doors).
- Always moving a little (≥ 1 % of the frame over 2 s); never a whip. Built: after a shot's last key the camera drifts towards its look point by `DRIFT` = 1.2 % of the distance per second (capped at 12 %), so held shots never freeze.
- Depth: fog with the sky colour from ≈ 30 to 70 units hides the world's edge.
- **Presets (0.7.0, `PRESETS` in `components/specs.tsx`).** Tested framings from the pilot, each clear of the caption band (top 20 %) in vertical and horizontal. A spec key names one and may shift it (`d` = position offset, `dl` = look offset, both ≤ ≈ 0.4 m so the band stays clear; `fov` overrides). New framings are added here only after a still check.
  | Preset | pos → look (m), fov | For |
  |---|---|---|
  | `street.wide` | [1.2, 8.5, 21] → [1.6, 1.4, −3], 50 | both clinics + city; opening, chapter turns |
  | `street.morning` | [0.6, 7.2, 19] → [0.4, 1.4, −3], 50 | the street for walks between the clinics |
  | `clinic.front` | [4.3, 2.45, 4.8] → [4.2, 1.45, −3.6], 42 | our clinic through the glass, desk + door; the sign stays above the frame |
  | `clinic.door` | [3.4, 2.0, 4.4] → [3.4, 1.2, −2], 46 | outside our door, to walk in |
  | `desk.close` | [4.6, 2.6, −0.7] → [4.4, 1.5, −3.6], 44 | the desk phone; bubbles above it ≤ 0.9 wide |
  | `desk.props` | [4.85, 2.5, −0.9] → [4.85, 1.25, −3.45], 56 | 2–3 objects side by side on the desk (x 4.4 … 5.6) |
  | `desk.orbit` | [5.25, 2.0, −0.6] → [4.6, 1.75, −3.6], 48 | low three-quarter on the phone; bubbles at y 1.68 – 2.08 |
  | `desk.panel` | [4.55, 2.4, −1.2] → [4.45, 1.55, −4.2], 50 | the desk in a split panel |
  | `dentist` | [3.9, 1.9, −2.3] → [1.9, 1.5, −5.8], 52 | over the dentist at work |
  | `chair` | [3.7, 2.15, −2.05] → [1.85, 1.25, −5.9], 58 | the dental chair, dentist, certificate; lamp under the band |
  | `sign` | [3.4, 3.9, 6.4] → [3.4, 3.85, −1.9], 42 | the shop sign, centred under the band |
  | `site.phone` | [3.62, 2.35, 5.9] → [3.6, 1.6, 2.6], 40 | a hand phone in front of our clinic (phone at [3.6, 1.4, 2.6]) |
  | `home.bed` | home + [1.4, 2.3, 6.4] → home + [−0.6, 1.15, −0.8], 44 | Sara on the bed; a card fits at y 1260 |
  | `home.panel` | home + [1.5, 2.1, 4.4] → home + [−0.75, 1.15, −0.5], 40 | Sara in a split panel |
  | `hand.phone` | home + [0.25, 1.62, 4.75] → home + [0.2, 1.52, 1.6], 40 | the phone in Sara's hand (phone at home [0.2, 1.25, 1.75]) |
- **Writing a shot's keys:** first key = a preset on the shot's first word; a push-in ends ≤ 25 % closer on the action word (≈ 1.5 m on the desk and home presets, ≈ 5 m on the street wides); a key that moves between sets is a transition, not a key. A shot ≥ 4 s with two framings gets a middle key that **holds** the first framing until the action word (pilot 15: hold until «١٥٠٠» shatters, then move to the calendar), so the camera never leaves an action before it happens.

## 11. Sound
- Reference (measured, not adopted): VO + a **continuous music bed** (no gaps below −45 dB), −14.1 LUFS, LRA 3.8 LU.
- **SFX only, no music** (user, 2026-12-10). The style owns the rules (`components/sfx.ts`), the video owns the sounds (DECISIONS.md: Soundza per video, `videos/<slug>/sfx/` with manifest + licence; reusing files from an earlier approved kit is fine, marked `from_kit`).
- **Roles and timing** (the style decides when; the video's `film.sound` maps roles to sounds; a list rotates; a missing role stays silent):
  | Role | When (hit) |
  |---|---|
  | `cut.fly` | 0.05 s before the new shot (fastest push, strongest blur) |
  | `cut.dissolve` | mid-dissolve (start + 0.2 s) |
  | `cut.split` | start + 0.12 s (the panels are fastest) |
  | `cut.white` | half-way into the white fade (start − 0.075 s) |
  | cut, move | silent |
  | `card.chat`, `card.bell` | the card pops (`from` + 0.05 s), by its icon |
  | `end.glow` | the end-card phone lights |
  | story actions | the video lists `{role, at}` in `film.cues`, each **on its action word** (the same time the picture acts) |
- A sound is placed by its **peak** (`tools/sfx_peaks.py`): the file starts at hit − peak.
- **Sound brief per role (the pilot's kit, gains before `SFX_LEVEL`):**
  | Role | Sound | Gain |
  |---|---|---|
  | `cut.fly` | a space swoosh | 0.6 |
  | `cut.dissolve` | a soft low smooth whoosh | 0.45 |
  | `cut.split` | a fast swish | 0.65 |
  | `cut.white`, `swoosh` (a card or object travelling) | a soft air whoosh | 0.45 |
  | `card.chat`, `reply` | a short chat blip | 0.3 |
  | `card.bell` | a soft notification bell, cut at 1.2 s | 0.35 |
  | `buzz` (a phone lights) | a short phone buzz | 0.6 |
  | `tag`, `rise` | a bright soft thump | 0.3 |
  | `badge` | a short pop (pop-4) | 0.3 |
  | `bubble` | two pops rotating (pop-4, cartoon pop); the kit's bubble-tap file is unused | 0.3 |
  | `tap`, `lamp` | a soft UI click | 0.6 |
  | `check` | a metal ding | 0.45 |
  | `sign` | a card snap | 0.7 |
  | `tick` (clock running) | a clock tick, cut at 0.25 s, every 0.12 s | 0.8 × 0.8 |
  | `page` | a quick page flip | 0.9 |
  | `shatter` | glass breaking | 0.75 |
  | `end.glow` | a glassy shimmer, cut at 1.2 s | 0.4 |
- **Story actions: which word (0.7.0):** each cue sits on the word where the picture acts; these are the pilot's, the defaults for a new video:
  | Action | Role | At |
  |---|---|---|
  | a phone lights | `buzz` | the light word («نوّر»); a phone lit by a travelling card: 0.2 s before its scene's first word |
  | a tag swings / a sign rises | `tag` / `rise` | the word + 0.05 / + 0.15 s |
  | an unread badge | `badge` | the waiting word («ينطر») |
  | a card or object travelling | `swoosh` (gain 0.7) | half-way along its path (card `to.at` + 0.3 s; a card leaves 0.45 s after its pop, `dur` 0.6) |
  | typing… / a reply bubble | `bubble` / `reply` | typing on the app's name, two words before the verb («الواتساب»); the reply on the word after the verb («بروحه»); the green ring on the verb («يرد») |
  | a thumb tap + its result | `tap` + `check` | tap on the action word + 0.05 s, check 0.15 s later; a booking: tap on the verb, check on the next word |
  | a lamp, a switch | `lamp` | the word |
  | a sign turning over | `sign` | the middle of the flip; the flip runs from the brand's first word + 0.35 s to its second word + 0.25 s |
  | questions answered | `bubble` | each bubble's pop |
  | a clock running | `tick` × 11, 0.12 s apart, gain 0.8 | from the number word |
  | a calendar page | `page` | each flip + 0.09 s (the page's peak) |
  | glass shatter | `shatter` | the old price's word |
- **Not on the list = no sound.** Don't add swooshes for objects that slide in under a transition (pilot: the gift box in 14 is silent).
- **Levels:** `SFX_LEVEL` **0.25** (as the other approved styles). Every role peaks between ≈ −28 and −34 dB in the SFX stem (clock ticks ≈ −37, there are many); the stem sits ≈ **12.5 dB under the VO** (pilot: −34.6 vs −22.0 LUFS); VO + SFX adds < 0.1 LU. Density ≈ 0.85 cues / s, each on a change, an action word or a card.
- Don't stack: a transition whoosh, an object swoosh and a page flip inside 0.3 s turn to mush (pilot: the gift-box swoosh was dropped under the 13→14 dissolve).
- **Check stems:** variants `sfx` and `vo` (`defineVideo({variants})`), render `--codec=wav` (fast, no frames), mix with `amix=normalize=0`, measure with `ebur128`; check each cue's peak in the SFX stem within ± 50 ms of its hit (closely spaced runs like the clock ticks and cues under a louder whoosh read as false flags).
- Every SFX fades over the film's last 0.3 s (9 frames) so nothing is cut off; the VO ends on its own. Master: `python3 tools/master.py` → −14 LUFS, ≤ −1 dBTP.

## 12. Components
- `index.tsx`: engine entry (`defineStyle`): `LowpolyFilm`, or the spike / font test by `film.mode`.
- `components/LowpolyFilm.tsx`: the film. `LFilm` = words, tones (caption colour per word index), shots, brand, vo. A `Shot` = start (s), env, camera keys `{t, pos, look, fov}` (cubic in-out between keys, hold outside), `world(t)` (the 3D at time t), cards, or `end` (end card). Layers: sky gradient → `ThreeCanvas` (`flat`, shadows, fog) → end card → cards → captions → VO.
- `components/World.tsx`: kit (§6): `B`, `Cyl`, `Facet`, `Panel`, `Figure` (stand / sit, walk cycle, two-joint arms, head yaw / pitch, held prop), `ARMS` presets (`cheekL/R`, `phoneL/R`, `restSit`, `tool`), `Phone`, `Clock`, `City`, `Street`, `Plant`; palettes `PAL`, `ENV` (night / morning).
- `components/sets.tsx`: `Lights`, `Ring`, `Halo`, `Clinic` (glass front, sign, desk + phone, waiting chairs, dental chair with `patient`, lamp, clock, certificate), `StreetSet` (two clinics, lamps), `HomeSet` (Sara's room), `chatDraw` + `HandPhone` (close-up), cast looks `SARA`, `DENTIST`; world anchors `OUR`, `OUR_X`, `FRONT_Z`, `HOME_X`.
- `components/overlay.tsx`: `Captions` (groups from punctuation, word build, group dissolve, Latin runs kept in order), `NotifyCard` (optional `to`: travel to a new y, shrink into a phone), icons.
- `components/props.tsx`: story props (§6).
- `components/sfx.ts`: sound rules (§11): `planCues`, `hitOf`, `SFX_LEVEL`; types `LSfx`, `LSoundBook`, `LCueSpec`. `LFilm.sound` (roles → sounds) and `LFilm.cues` (story actions).
- `LowpolyFilm` also: `Shot.in` (transition, §8), `Shot.panels` (split screen: each panel its own env, camera and world), `DUR`, `DRIFT`.
- `components/EndCard.tsx`: white end card from an `EndCardSpec` + the brand's `Mark`.
- `components/fonts.ts`, `components/tex.ts`: faces and canvas textures.
- `components/Spike.tsx`, `components/FontTest.tsx`: render checks (`videos/_checks/lowpoly-spike/`).
- **Scene specs (0.7.0):** `tools/specs.mjs <videoDir>` (the storyboard's JSON block → `scenes.gen.json`, word references → seconds, checks ids, env, sets, transitions); `components/specs.tsx` → `fromSpecs` (shots with world functions), `PRESETS` (§10), `ANCHORS`, `LOOKS`; `templates/film.ts` (used by `tools/new-video.mjs`). A video never writes shots by hand. The pilot keeps its hand-written `shots.tsx` (approved before specs existed); its specs are in its `storyboard.md` and render the same frames (check `videos/_checks/lowpoly-pilot-specs/`).
- **Anchors (metres, world; `ANCHORS`):** our clinic `our` = [3.4, 0, 0] (`OUR_X` 3.4), glass front at z `FRONT_Z` −1.9, `door` = [3.4, 0.16, −1.9] (the door tag hangs at door + [0.35, 2.39, 0.09]), `sign` = [3.4, 3.85, −1.9], `phone` = [4.4, 1.3, −3.58], `desk` top = [4.9, 1.27, −3.6] (`DESK_TOP` 1.27, desk objects at y 1.27, x 4.4 … 5.6, z −3.35 … −3.5), dental `chair` = [2.1, 0.16, −5.6] (dentist stands at [2.15, 0.16, −6.45], rotY −0.36), wall clock in the interior at y ≈ 2.6 (keep it under the band), mullions at x 3.4 ± 0.75; the other clinic `other` = [−3.6, 0, 0], `otherDoor` = [−3.6, 0.16, −1.9]; Sara's room `home` = [60, 0, 0] (`HOME_X`), its props are local to the room: Sara on the bed at [−0.85, 0, −0.35] (seat 0.66), a ground ring under her at [−0.85, 0.01, 0.35].
- `tools/scene-frames.mjs <videoDir>`: one still per shot (0.1 s before the next shot's transition begins), `name:frame` pairs for `tools/render-keyframes.mjs`.
- **Rendering:** 3D needs the ANGLE GL backend: `npx remotion render … --gl=angle`, stills with `GL=angle node tools/render-keyframes.mjs …` (front matter `render_gl: angle`).
- **Dependencies:** this is the first style that needs **`three` 0.187, `@react-three/fiber` 9.8, `@remotion/three` 4.0.549** (added to the project `package.json` 2026-12-10, `@types/three` as dev). The plugin build (`tools/build-plugin.mjs`) and the plugin's package must ship them before this style is approved.

## 13. Pitfalls
- Render 3D stills and videos with **`--gl=angle`** (used for every spike still; the default GL was not tried, Remotion's docs advise angle for three.js).
- The camera must be set every frame from `useCurrentFrame()` (no `useFrame` / r3f clock): Remotion renders frames out of order.
- First spike framing was too tight and too dark (fov 32°, low light): use fov ≈ 50° in vertical, hemisphere light ≈ 1.7 + one directional ≈ 1.3.
- Glass must be very transparent (opacity ≈ 0.18) or the interior reads gray.
- The street mesh has an edge: keep it outside the frame or under fog.
- Pillow cannot shape Arabic on this Mac (no raqm): compare faces by rendering in Remotion, not with Pillow.
- `film.ts` cannot hold JSX: shots go in `shots.tsx` (keyframes v01).
- The timing tool drops the shadda (نوّر → نور): the film restores the script's spelling per word (`SPELL` in the pilot's `shots.tsx`).
- Camera inside a set: check what sits between the camera and the subject (a person, the desk monitor) at the hero frame; the first K4 framings were blocked twice.
- A dental lamp aimed at a face burns it out under the morning light: keep it ≤ 1.0 point light at ≤ 2.6 m.
- Skin under night light reads gray-brown on big close-up hands: the phone screen lights the hand (point light in `HandPhone`).
- **Caption band vs the set (motion v01):** the top 20 % of the frame belongs to the captions. A shop sign, wall clock or bubble there collides with the words: aim the camera down (look point lower, camera higher) so signs and clocks leave the band.
- Desk close-ups closer than ≈ 1.5 m turn the scaled phone into a white slab and push bubbles out of frame: keep ≥ 2 m and size floating bubbles ≤ 0.9 units.
- Do not orbit a camera across the glass front: the mullions sweep through the frame. Push through one pane instead (mullions at the clinic's x ± 0.75 and its edges).
- Two objects on one desk spot hide each other: side by side, reading order right → left (the new price on the reading side).
- Walk speed: ≤ ≈ 3.3 units/s, or start the walk before the cut so a long crossing fits the line.
- `sfx.ts` and `LowpolyFilm.tsx` import each other: never read the other file's constants at module load (pilot crash: "Cannot access 'DUR' before initialization"); read them inside functions.
- Onsets only 0.1 s after the word before are often aligner collapses (motion v01: «Dental» was 0.23 s early). Before an action hangs on such a word, check the loudness envelope and re-time it (`RETIME`).

## 14. Open choices
1. ~~Pilot script~~ → Dental Clinic, «The message at 11 pm», user's script and Kuwaiti VO; storyboard v1 approved (2026-12-10).
2. Grade: night lifted (hemisphere 1.6, no tone mapping: `flat`), morning added; to approve with keyframes v01.
3. ~~Text inside the 3D: canvas texture or HTML overlay~~ → canvas textures (0.2.0).
4. ~~Music bed or SFX only~~ → SFX only (user, 2026-12-10).
5. ~~Horizontal layout~~ → built 0.3.0 (§2), approved with H1 / H5 (2026-12-10).

## 15. Storyboard template (0.7.0)
`storyboard.md` = the table (one row per shot, for reading and approval) **plus** a `## Scene specs` section with one fenced ```json block. The block is the **contract** (DECISIONS.md): `node styles/lowpoly-diorama/tools/specs.mjs <videoDir>` turns it into `scenes.gen.json`, and `film.ts` (from `templates/film.ts`) loads it with `fromSpecs`. Never write shots by hand. Specs are written from §5b / §7–§11 when the storyboard is made, corrected at every review, and **kept in step with the film**: a change made in the motion phase goes into the specs (and the table row) the same day.

Table columns:

| # | Start (word) | VO | Set · camera (preset) | Subject · action on the word | Ring | UI | Caption colours | Transition in (§8 words) | Env | Muted read | Keyframe |
|---|---|---|---|---|---|---|---|---|---|---|---|

**Spec block** (JSON; every time is a word reference: `"w38"` = word 38's onset, `"w38.end"` its end, `"w38+0.45"` / `"w38-0.1"` shifted):
```
{
  "spell": {"<word index>": "<script spelling>"},          // §13: the aligner drops the shadda
  "retime": {"<word index>": <seconds>},                    // §13: a collapsed onset, measured from the loudness envelope
  "tail": 0.5,  or  "durationSec": <VO file length>,       // §9
  "tones": {"yellow": [i…], "coral": [i…], "green": [i…]},  // §3 meaning rule, caption word indices
  "shots": [ <shot>… ],
  "cues": [ {"role": "<§11 role>", "at": "<time>", "gain"?: n, "n"?: count, "step"?: s} … ]   // story actions (§11 table)
}
<shot> = {
  "id": "01", "start": "w0", "env": "night" | "morning",
  "in"?: "fly" | "dissolve" | "split" | "white",           // §8; cut / move = leave it out
  "set": "street" | "home",                                 // not for panels / end
  "cam": [ {"t": "<time>", "preset": "<§10>", "d"?: [x,y,z], "dl"?: [x,y,z], "fov"?: n}
         | {"t": "<time>", "pos": <vec>, "look": <vec>, "fov": n} … ],
  "our"?: {"lit", "phoneLit", "clock", "lampOn", "signFlip": <value>, "label2"?: "<sign text>"},   // street: our clinic
  "lamp"?: 0 | 1,                                           // home: bedside lamp
  "cast"?: [ {"look": "SARA" | "DENTIST" | "PATIENT" | "RECEPTION" | {look}, "p"?: <vec>,
              "path"?: {"pts": [["<time>", x, z]…], "face"?: "path" | <radians>, "step"?: 10},
              "pose"?: "sit", "seat"?: n, "armL"? / "armR"?: "<ARMS preset>" | {"sh": [<value>×3], "el": <value>},
              "rotY"? / "headPitch"? / "headYaw"?: <value>, "hold"?: "phone",
              "from"? / "until"?: "<time>", "slot"?: "chair"} … ],        // slot chair = seated in our dental chair
  "props"?: [ {"type": "ring", "p": <vec> | "follow": <cast index>, "y"?, "color": "coral|green|white|#hex", "g"?, "r"?}
            | {"type": "badge", "p", "at"} | {"type": "bubble", "p", "at", "until"?, "label", "check"?, "w"?}
            | {"type": "doorTag", "p", "at"} | {"type": "gift", "p", "at"}
            | {"type": "calendar", "p", "pages": [{"big", "small", "circle"?}…], "flips": ["<time>"…]}
            | {"type": "price", "p", "price", "color", "old"?, "riseAt"?, "hideAt"?, "w"?} | {"type": "shards", "p", "at", "color"}
            | {"type": "handPhone", "p", "r", "thumb"?: <value>, "chat": {"header", "msgs": [{"out", "text", "time", "at"?}…],
                 "status"?, "chip"?: {"at", "text"}, "buttons"?: {"at", "labels"}, "pressAt"?} | "site": {"name", "pickAt", "bookAt"}} … ],
  "panels"?: [ {"env", "set", "cam", "our"?, "cast"?, "props"?} … ],   // split: top → bottom (vertical)
  "cards"?: [ {"from": "<time>", "until"?, "sender", "text", "icon": "chat" | "bell", "y": 1260, "x"?, "to"?: {"y", "x"?, "at", "dur"?, "into"?}} ],
  "end"?: {"glowAt": "<time>", "spec": {"head": [l1, l2], "chips": […], "button", "foot", "site": {"name", "cta"}, "bubble", "accent", "brandColor"}}
}
<vec>   = [x, y, z] | {"a": "<anchor §12>", "d"?: [dx, dy, dz]} | {"step": "<time>", "from": <vec>, "to": <vec>}
<value> = n | {"ramp": ["<t0>", "<t1>"], "from"?: 0, "to"?: 1, "ease"?: "linear" | "inout" | "out"}
            | {"pulse": ["<t0>", "<t1>"], "amp"?: 1} (a press: up and back) | {"wave": hz, "amp": n, "base"?: n} (idle work)
            | {"step": "<time>", "from": v, "to": v}
```
- **Defaults** (what a spec may leave out): `our.lit` 1, `clock` 10, the rest 0; ring `g` 1, `r` 0.75; a walker's ring follows it at y 0.17; `slot: "chair"` puts the figure in the chair (its ring at the chair, r ≈ 1.05). Cards: y **1260** (one card), **640 → 1430** for a card travelling from the top panel into the bottom one (panel centres), 1250 under a full-figure shot.
- **Sitting down** happens on the word **before** the seat's word (pilot 10: seated on «على», the lamp on «كرسيك»), so the walker is out of the camera's way before the chair framing lands.
- **Questions answered** (13): three short questions a patient would send at night, in the VO's dialect, ≤ 3 words; pops on the first word of the line + 0.3 s, then on every second word.
- **A state change** (walking → seated) = two cast entries for the same person, one `until` and one `from` the same word (pilot 10); a ring `follow`ing the first moves to the second.
- **Example** (pilot 07, the phone answers by itself):
```json
{"id": "07", "start": "w36", "env": "night", "set": "street",
  "cam": [{"t": "w36", "preset": "desk.close"}, {"t": "w40+0.6", "pos": [4.5, 2.35, -1.55], "look": [4.4, 1.55, -3.6], "fov": 44}],
  "our": {"lit": 0, "phoneLit": 1, "clock": 11},
  "props": [
    {"type": "bubble", "p": {"a": "phone", "d": [0, 0.42, 0]}, "at": "w38", "until": "w40-0.05", "label": "يكتب…", "w": 0.55},
    {"type": "bubble", "p": {"a": "phone", "d": [0, 0.42, 0]}, "at": "w40", "label": "هلا سارة، ١٠ الصبح؟", "check": true, "w": 0.9},
    {"type": "ring", "p": {"a": "phone", "d": [0, -0.15, 0]}, "color": "green", "g": {"ramp": ["w39", "w39+0.3"]}, "r": 0.42}]}
```
- The pilot's full block (17 shots, 25 cue lines) is in `videos/2026-12-10-clinic-night-message/storyboard.md`.
