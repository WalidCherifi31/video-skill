# STATUS: where we are now

> Read this first in every new session, then `tracking/LOG.md` (history) and `DECISIONS.md` (agreed rules).
> Update this file at the end of every work step: **Now**, **Next**, **Waiting on the user**.

_Last updated: 2026-12-15 (`mint-arch` 0.6.0 approved; plugin 0.6.0 committed, push waiting on the user)_

## Project in one line
A reusable Remotion video system: pick a **style** and an orientation, give a **script and a voice-over**, and get an MP4 that follows the style. Right now we are running the **pilot** of the first style, `styles/pictogram-motion/`, on the dental-booking video `videos/2026-12-08-dental-booking/`. The Skill itself is built only after the pilot is approved.

## Phase map
| # | Phase | State |
|---|---|---|
| 1 | Grilling: system decisions | ✅ done (`DECISIONS.md`) |
| 2 | Storyboard v1 + vertical keyframes v01 | ✅ approved |
| 3 | Horizontal keyframes (H1, H5) | ✅ approved |
| 4 | Motion draft v01 | ✅ approved |
| 5 | Sound draft v02 (fixed SFX palette in the style) | ⛔ superseded by the refactor below |
| 6 | **Refactor R1**: per-video SFX, full captions, script-driven illustrations | ✅ built (style 0.5.0-draft) |
| 7 | Keyframes v02 (after R1): `keyframes/v02/` + `contact-sheet.png` | ⏸ not approved; user moved on to R2 |
| 7b | **Refactor R2**: grid, one ground + vivid illustrations, shape-morph continuity, Icons8 source | ✅ approved (keyframes v03, morph look, morph pairs) |
| 8 | Motion + sound draft v03 | ✅ approved 2026-12-08 (`drafts/v03-540p.mp4`) |
| 9 | Second test: **rebuild** from the same script + VO (user's choice) | ✅ run; 9 style.md gaps found, waiting on the user |
| 9b | **User edits after the rebuild** (one grid kind, lighter grid, no corner text, arc captions) | ✅ built (style 0.8.0-draft); stills + test clip waiting on approval |
| 10 | Build the Skill: plugin on a private GitHub marketplace (`SKILL-PLAN.md`) | ✅ built, tested, approved; pushed to private repo `WalidCherifi31/video-skill` |

## Style `kinetic-editorial`: APPROVED 2026-12-08 (ready for the Skill phase)
User asked to copy the style of a reference video (17.9 s, English VO) and save it as a new style. Analysed frame by frame (frames every 0.5 s and 0.1 s around transitions, colours sampled, grid measured, audio transcribed and measured).
- `styles/kinetic-editorial/style.md` (now **0.7.0, approved**) + `references/` frame sheets (the video itself is not copied).
- Pilot on the dental Arabic VO (user's choice): `videos/2026-12-08-dental-booking-kinetic/` (storyboard v1, film.ts, keyframes v01 K1–K5 + `contact-sheet.png`). Composition `DentalKinetic-vertical`.
- Keyframes approved: vertical K1–K5 and horizontal H1/H5.
- **Motion draft v01 rendered** (2026-12-08): `videos/2026-12-08-dental-booking-kinetic/drafts/motion-v01-540p.mp4` (540p, VO only, mastered −14 LUFS). All 23 scenes, 18 new code-drawn objects with word-synced actions, transitions (zoom 01→02, cuts on ground changes 02→03 and 19→20, push / swipe alternating inside chapters), idle drift. Transition strips: `drafts/motion-v01-strips-1.png`, `-2.png`. Action sync: `drafts/motion-v01-sync-check.png`.
- Motion v01 **approved**. Music: **SFX only** (user's choice).
- **Sound draft v02** (2026-12-08): `videos/2026-12-08-dental-booking-kinetic/drafts/sound-v02-540p.mp4` (mastered −14.1 LUFS / −1.4 dBTP; 86 cues checked). Style 0.4.0-draft.
- Sound draft v02 **approved** (2026-12-08). Second test: clean **rebuild** from the same VO (user's choice) **run**: `videos/2026-12-08-dental-booking-kinetic-rebuild/REBUILD-REPORT.md`. Structure rebuilds exactly; the type design (line layout, sizes/fit, colour accents, roles) lives only in the pilot's film.ts (9 gaps; S04 and S12 overflow).
- Object source settled: code first, Icons8 Liquid Glass Color only for missing subjects (style 0.5.0-draft).
- **Rebuild gaps written in + re-run** (2026-12-08, style 0.6.0-draft): §5b scene type design, §7 action word, §9 tail, §11 sound brief, §15 storyboard template; auto-fit in `Kinetic.tsx` (pilot unchanged, 23/23 stills identical); pilot storyboard has a scene-spec block. Round trip from the specs: **0 differences**. Re-run from the rules alone: structure identical, type design still differs (24 tokens, layout in 12/21 scenes), no overflow; the rule "one group → all in the head" leaves the bottom empty (S18, S22, S23) and shrinks S21. Report: `REBUILD-REPORT.md` → "Re-run"; stills `keyframes/compare-pilot.png`; draft `drafts/rerun-0.6.0-540p.mp4`.
- **One-group rule fixed + scene specs are the contract** (2026-12-08, style 0.6.1-draft, DECISIONS.md): S18, S21–S23 re-derived, no empty bottoms; rules-only layout diffs 10/21. Draft `drafts/rerun-0.6.1-540p.mp4`, close-up `keyframes/one-group-fix.png`.
- **Second test approved** by the user (2026-12-08). Style → 0.7.0. All creation checks passed.
- The pictogram-motion arc-caption changes are still waiting on the user's list of changes.

## Now: style `mint-arch` 0.6.0 **approved** (2026-12-15, no second test: user's choice); plugin video-skill 0.6.0 committed, not pushed
- Plugin 0.6.0 ships `mint-arch` (templates, `tools/scene-frames.mjs`) and the example `examples/clinic-arch` (the pilot «ما طلعت بالجواب»); the make-video guide covers mint-arch. Built with `node tools/build-plugin.mjs`; committed; **push waits on the user**.

History of the style (from a user reference reel, 2026-12-14):
- Reel downloaded and analysed (64.7 s, 1080×1920, 30 fps, Egyptian Arabic VO, voice only, −14.2 LUFS). Study copy `videos/_refs/mint-arch/` (git-ignored). The reel is a third-party brand's ad: style only; no script, brand or CTA copied.
- Look: near-white ground + mint glow arch; green-outlined arch frames with flat avatar busts (1, 2 or 3 in a row); stacked headline (1–3 centred lines, normal 80 px + big 120–145 px, key words green) built word by word with a 0.17 s blur-in = the full caption track; numbered chapter chip; UI props on their words (bubbles, week chips, phone + notification, product cards, clock card, stamp, columns); quick 5–6 frame crossfades, rare hard cuts; no camera; green = good, red `#DF3C44` = problem. Font: Cairo 900 (closest match).
- `styles/mint-arch/style.md` + `references/` (sheets only).
- User settled (2026-12-14): name kept `mint-arch`; voice + soft UI SFX, no music; hero object in the arch = 3D with three.js.
- **Pilot** `videos/2026-12-14-not-in-the-answer/` (user's script + Kuwaiti female VO, 81.1 s, no brand named): timing done (134 words, fine pass). `storyboard.md` v1: 19 scenes, chips ①–③, 3D dental chair at 02 and 18, «موقع» end card; K1–K5 = 02, 04, 09, 11, 16. **Approved as proposed** (user, 2026-12-14).
- **Engine built** (style 0.2.0-draft) and **keyframes v01** rendered: `keyframes/v01/` K1 (02, 3D chair) · K2 (04, five clinics + you) · K3 (09, ghost + «مو موجودة») · K4 (11, website card) · K5 (16, price), `contact-sheet.png`, `compare-reference.png`. **Approved** (user, 2026-12-14).
- **Horizontal layout** built (style 0.3.0-draft: stage band left, headline column right) + end card (19): `keyframes/h01/` H1 (02), H5 (19), `horizontal-sheet.png`, `V19.png`. **Approved** (user, 2026-12-14). Approved K1–K5 unchanged (byte-identical).
- **Motion draft v01**: all 19 scenes built, `videos/2026-12-14-not-in-the-answer/drafts/motion-v01-540p.mp4` (vertical 540p, voice only, −14 LUFS). **Approved** (user, 2026-12-14).
- **Sound draft v01**: `videos/2026-12-14-not-in-the-answer/drafts/sound-v01-540p.mp4` (voice + soft UI SFX, 14.8 dB under the voice, −14 LUFS). **Approved** (user, 2026-12-14).
- **Finals**: `videos/2026-12-14-not-in-the-answer/final/` vertical + horizontal 1080p, −14 LUFS (horizontal fixed: wider text column, stage × 0.84). **Approved** (user, 2026-12-15).
- Second-VO test **skipped** (user: "Skip, release it", 2026-12-15); style 0.6.0 approved and released in plugin 0.6.0.

## Earlier: style `cozy-toon` 0.6.0 **approved** (2026-12-13, no second test: user's choice); plugin video-skill 0.5.0 committed (15039d5) and pushed
- Plugin 0.5.0 ships `cozy-toon` (templates, `tools/shot-frames.mjs`) and the example `examples/clinic-toon` (the pilot «راتب شهر واحد»); make-video guide covers cozy-toon. Built with `node tools/build-plugin.mjs`; committed and **pushed** to `WalidCherifi31/video-skill` (2026-12-13).
User sent `Video 01.mp4` (20.0 s, 720×1280, 24 fps) and asked for a new style. Analysed: frames every 0.5 s and 0.25 s, every frame round the 4 shot changes, colours sampled, sizes measured, audio level + spectrogram.
- Look: one ball-headed cartoon character (stick limbs, charcoal outfit) in a warm beige room (sofa, table, bookshelf, wall clock, light beam). A mood arc told by the face and floating symbols: calm → pile-up (alert / chat bubbles orbiting the head, sweat, vibration) → shock → turn (phone down, stands, sleeves up, clock spins) → action (✓ / trophy bubbles) → care (drinks water) → proud. Transitions: one dissolve, one run-through, two hard cuts.
- **No voice-over** in the reference (Whisper output was invented; spectrogram shows SFX + a quiet tonal bed). Captions (§5) are designed, not measured.
- The reference art is **AI-generated** painterly 2D: the style is a code-drawn SVG reconstruction (DECISIONS #7); a look test must show the gap.
- `styles/cozy-toon/style.md` (0.1.0-draft, all sections) + `references/` (frame sheets). Study copy `videos/_refs/cozy-toon/` (git-ignored). Not committed.
- Sound settled (user): **voice-over + SFX, no music** (style 0.1.1-draft).
- **Look test built** (code only, SVG): `videos/_checks/cozy-toon-spike/look-test-540p.mp4` (5 s, silent: calm → bubbles orbit + buzz + clock spin → shock → cut → proud with good symbols, sample Arabic phrase stickers), stills `keyframes/calm|pileup|shock|proud.png`, `keyframes/sheet.png`, side by side with the reference `keyframes/compare-reference.png`, `keyframes/clip-strip.png`. `check-style` passes; typecheck clean.
- **Look approved** (user, 2026-12-13). Name kept `cozy-toon`. Captions = the **story-telling caption** (every word, one at a time, white Cairo 900 + ink outline; sticker dropped; look test re-rendered, `keyframes/captions.png`). The hero is **cast per video** from the script and the voice-over.
- **Pilot** `videos/2026-12-13-one-month-salary/` (user's script + Kuwaiti female VO, 87.41 s): timing done (coarse + story-telling fine pass, 168 words; «٧٥٠» / «دينار» fixed by hand). `storyboard.md` v1: 19 shots, cast = off-screen female narrator, DR (clinic owner, hero), PT (patient), DR2 (employee doctor); two places (clinic, PT's home) joined by dissolves; K1–K5 = 01, 04, 09, 12, 15. Storyboard **approved as proposed** (no dishdasha, two places OK, no end card).
- Film engine `ToonFilm.tsx`, `Person` + outfits, `ClinicRoom`, cards and new symbols built. `shots.tsx`: 01, 04, 09, 12, 15 in full, the rest place + camera + cast. **Keyframes v02** `keyframes/v02/sheet.png` (K1 01, K2 04, K3 09, K4a/b 12, K5 15): **approved**.
- Horizontal layout (boxed, × 0.62, rooms widened); shot 19 built. `keyframes/h01/horizontal-sheet.png` (H1 = 01, H5 = 19): **approved**.
- All 19 shots built; approved keyframes diffed unchanged (`keyframes/regress/`). **Motion draft v01** `drafts/motion-v01-540p.mp4` (vertical, 540p, voice only, no SFX): **approved**.
- **Sound draft v01** `drafts/sound-v01-540p.mp4` (voice + 119 SFX, no music, −14 LUFS; SFX ≈ 13.5 dB under the voice): **approved**.
- **Finals** `final/one-month-salary-vertical-1080p.mp4` + `-horizontal-1080p.mp4` (−14 LUFS): **approved**.

## Earlier: style `story-telling` 0.3.0 **approved** (2026-12-13, no second test: user's choice); plugin video-skill 0.4.0 committed (72e3234) and pushed
- **Pilot** `videos/2026-12-12-empty-chair/` (user's script + Kuwaiti VO, 91.45 s): timing done (`styles/story-telling/tools/timing-fine.py`), `storyboard.md` v1 **approved**, 27 shots. Vertical keyframes v04 rendered (`keyframes/v04/contact-sheet.png`; K1–K5 = 01, 07, 17, 19, 27): **sent back** (pictures do not follow the voice). User chose "Drop them all" → `storyboard-v2.md` **approved**. Keyframes v06: 8 shots, start + end (`keyframes/v06/review-sheet.png`), **approved**. Horizontal 01 / 27: `keyframes/h02/`, **approved**. Motion draft v01: `drafts/motion-v01-540p.mp4`, **approved** (2026-12-13). Sound draft v02: `drafts/sound-v02-540p.mp4`, **approved** (2026-12-13). Finals: `final/empty-chair-vertical-1080p.mp4` + `-horizontal-1080p.mp4`, **approved** (2026-12-13). Pilot film done.
From a user reference reel (study copy `videos/_refs/story-telling/`, git-ignored). A sliced-open cartoon world (outlined 3D, street above, rooms below), told as a chain of problems and fixes: one clause = one shot, cut on «لكن / فـ / و»; one caption word at a time (Cairo 900), yellow label pills, ✓ / ✗ verdicts, drawn arrows, flash cuts, no music.
- `styles/story-telling/style.md` + `references/` + look-test components. Look test: `videos/_checks/story-telling-spike/look-test-540p.mp4` (4 s, silent, our own neutral scene).
- Film engine built (`components/StoryFilm.tsx`); eight shots built in full, the other 19 have only a camera. Horizontal layout written for 01 and 27. Not committed.

## Earlier: style `lowpoly-diorama` 0.8.0 **approved** (2026-12-11); plugin 0.3.0 pushed (2a0d1a6)
User sent an Instagram reel as the reference. Downloaded and analysed (44.8 s, vertical, Algerian Arabic VO + music bed): a **low-poly 3D diorama** (night street, lit shops, blocky people), one continuous story camera, word-built captions with meaning colours (yellow = default key word, coral = loss / problem, green = gain), notification cards, 2×2 split screen, radius dome, page-flip counter, glass shatter, white end card.
- `styles/lowpoly-diorama/style.md` 0.1.0-draft + `references/` (frame sheets only) + spike components. Reel study copy: `videos/_refs/lowpoly-diorama/` (git-ignored). 3D proven: three.js via `@remotion/three` renders with `--gl=angle` (`videos/_checks/lowpoly-spike/keyframes/pair.png`). Caption face: Cairo 800.
- New project dependencies: `three`, `@react-three/fiber`, `@remotion/three`, `@types/three` (the plugin must ship them before this style is approved).
- Pilot = **new script for one of the user's own brands** (user's choice; the reel's script, VO and branding are not copied).
- **Pilot** `videos/2026-12-10-clinic-night-message/` (Dental Clinic, Kuwaiti VO 57.05 s). Storyboard v1 **approved** (as proposed). Vertical keyframes K1–K5 and horizontal H1 / H5 **approved**. **Motion draft v01 approved**. Sound = SFX only (user). **Sound draft v01 approved** (SFX only). **Finals approved** (`final/`, vertical + horizontal 1080p). Pilot film done. Rebuild run 1 (11 gaps) → style **0.7.0** (scene specs, presets, template) → **rebuild run 2 approved** (second test, user 2026-12-11) → style **0.8.0 approved**; pilot `film.ts` loads its scene specs; shipped in plugin 0.3.0 (pushed 2026-12-11, commit 2a0d1a6).

## Earlier: teal-noir APPROVED, in the plugin (2026-12-10, style 0.8.0, plugin 0.2.0)
- User: "Approve second test" → `styles/teal-noir/style.md` **0.8.0, approved** (text direction rtl).
- Skill phase for teal-noir: plugin **video-skill 0.2.0** built: styles kinetic-editorial 0.8.0 + teal-noir 0.8.0; examples `dental-kinetic` + `clinic-teal` (the teal pilot, so its sound kit ships); brands dental-n + dental-clinic. Skill text made style-neutral (spec tool, sound kit and sound book per style); new `styles/teal-noir/tools/scene-frames.mjs`. Marketplace validation passes; an unpacked copy typechecks and renders the teal example pixel-identical to the pilot.
- Committed `3cd012c` and pushed to `main` of `WalidCherifi31/video-skill` (user: "commit and push"). Users get it with `/plugin update`.

## Earlier: teal-noir second test (2026-12-09, style 0.7.0-draft; re-run done)
- Sound draft v02 **approved** (user). Pilot film done (keyframes, motion, sound).
- Second test = clean **rebuild** from the same clinic script + VO (user's choice; DECISIONS.md). Folder: `videos/2026-12-09-clinic-cinematic-site-rebuild/`.
- Gaps written in (style **0.7.0-draft**): §15 spec grammar + `tools/specs.mjs` + `components/specs.ts` + `templates/film.ts`; §5b/§7/§9 rules; §11 sound brief. Pilot now built from its spec block (0 differences, 13 stills pixel-identical). Run 2 (rules alone): 12 field differences (satellite places, 2 named exceptions, 2 action floors), SFX identical in level and onsets, 4/13 stills pixel-identical.
- Run 1: `drafts/rebuild-540p.mp4`, `keyframes/compare-pilot-run1.png`, `REBUILD-REPORT.md`. Structure, motion, timing identical; 16/19 action times; differences in per-scene design (italic colour, merged boxes, light role, satellites, brackets, entrances, offsets) and SFX gains. 13 gaps; main one: no §15 storyboard template / scene-spec blocks, no `templates/film.ts`.

## Earlier: teal-noir pilot, sound draft v02 (2026-12-09, style 0.6.0-draft)
- User on sound draft v01: "remove the music and reduce the sfx volume". teal-noir is now **SFX only**; `SFX_LEVEL` 0.5 → 0.25 (−6 dB).
- **Sound draft v02**: `videos/2026-12-09-clinic-cinematic-site/drafts/sound-v02-540p.mp4` (−14.0 LUFS / −1.5 dBTP). SFX ≈ 14 dB under the VO; 50 cues on their hits.

## Earlier: teal-noir pilot, motion draft v01 (2026-12-09, style 0.4.0-draft)
- Horizontal H1 / H5 **approved** (user): all style-creation keyframes done.
- Built: 8 more code objects (`objects/more.tsx`, registry `objects/registry.ts`), 7 transitions + end dive (`TT` in `TealFilm.tsx`), camera push-in. textWhip not built (not used in the pilot).
- **Motion draft v01**: `videos/2026-12-09-clinic-cinematic-site/drafts/motion-v01-540p.mp4` (42.0 s, VO only, −14.0 LUFS / −1.5 dBTP). Checks: `drafts/motion-v01-strips-1/-2.png` (13 transitions), `drafts/motion-v01-sync-1/-2.png` (16 actions, all on their word).

## Earlier: teal-noir pilot, horizontal keyframes H1 / H5 (2026-12-09, style 0.3.1-draft)
- Vertical K1–K5 **approved** (user). Horizontal layout built; `keyframes/v01/H1.png`, `H5.png`, `horizontal-sheet.png`. Vertical stills unchanged.

## Earlier: teal-noir pilot, vertical keyframes v01 (2026-12-09, style 0.3.0-draft)
- Storyboard v1 **approved** (user). Engine built (`styles/teal-noir/index.tsx`, `TealFilm.tsx`, `Ground.tsx`, `Type.tsx`, `objects/`); faces Cairo (+ `@fontsource/cairo` devDependency) and Amiri Bold Italic; brand kit `brands/dental-clinic/Logo.tsx` (tooth mark drawn in code). `check-style` passes; typecheck clean; registry now has 3 styles.
- Pilot `film.ts`: all 13 headlines, ghost words, transition kinds; objects for K1–K5 only. Composition `ClinicCinematic-vertical` (+ horizontal registered, not designed yet).
- **Keyframes v01** rendered: `videos/2026-12-09-clinic-cinematic-site/keyframes/v01/` K1–K5 + `contact-sheet.png`. Scenes cut (transitions come in the motion phase).

## Earlier: teal-noir pilot, storyboard v1 (2026-12-09, style 0.2.0-draft)
- User settled open choices 1–4: headline + full word-synced caption line; objects code first, one Icons8 3D set toned gray + teal only for gaps; ghost word = scene's key word; music bed + SFX (style.md 0.2.0-draft).
- Pilot video `videos/2026-12-09-clinic-cinematic-site/` (made by hand: the style has no engine or template yet): `Script.md`, `vo.mp3` (Kuwaiti Arabic, 41.0 s), `VIDEO.md`, timing done (`timing/captions.json`, 75 words, 0.10–40.50 s; phrase starts match the pauses; 12 sub-0.11 s onset gaps inside phrases, as in the dental pilot: action words checked in the motion phase).
- **Storyboard v1** written: `storyboard.md`, 13 scenes in 4 chapters, K1–K5 marked (01, 05, 06, 09, 12). Brand: demo clinic «دنتل كلينك», logo to draw in code into `brands/dental-clinic/`.

## Earlier: new style `teal-noir` started from a reference (2026-12-09, style 0.1.0-draft)
User asked to analyse a new reference video and add its style. Reference: 58.5 s, 720×1280, 30 fps, English VO + music bed (−14.3 LUFS). Studied: one frame a second, full-size stills, 0.1 s strips around 9 transitions, colours sampled, grid measured, VO transcribed for pace only (≈ 2.3 words/s, ≈ 4.5 s per scene).
- Look: dark charcoal ground lit top-left (`#40464C` → `#1D1F21`), fine grid, 45° light streaks; one teal accent (`#43CBC5`, glow `#65DDD5`); white heavy caps + teal italic serif caps, teal highlight boxes; monochrome / glass / halftone hero objects whose key part glows teal; teal corner brackets, small UI bits, a giant ghost word; graphic transitions (teal shape wipe, block mosaic, giant-text whip, zoom-through, fly-through, scatter, end dive) and a camera.
- `styles/teal-noir/style.md` (0.1.0-draft, all schema sections) + `references/` (frame sheets only, not the video). No components yet: no `index.tsx`, so the registry skips the folder and `check-style` reports only that.

## Earlier: kinetic-editorial refactor, step 2 = SFX level −65 % (2026-12-09, style 0.8.0, plugin 0.1.2)
- Rule: `SFX_LEVEL = 0.35` in `components/sfx.ts` multiplies every SFX cue (≈ −9.1 dB) on top of the video's gains (§11). Skill `sound.md` level check follows the style's target (≈ +0.1 LU over the VO alone).
- Pilot measured: VO −22.2 LUFS, VO + SFX −22.1, SFX alone −35.2. Plugin rebuilt (0.1.2); committed 31e4389 and pushed to `main` (2026-12-09).

## Earlier: kinetic-editorial refactor, step 1 = text direction (2026-12-09, style 0.7.2, plugin 0.1.1)
User asked to refactor the production `kinetic-editorial` style; first issue: RTL / LTR anchoring.
- Bug: head / foot blocks were right-aligned inside themselves but sat at the **left** of their column (Arabic started at x ≈ 850 instead of the right margin x 1000). Fixed in `KineticFilm.tsx` (block takes the film's `direction`). Strike bar grows from the reading start; stars mirror in RTL. Push direction was already correct (comment fixed).
- Measured: Arabic lines now end at x ≈ 1000 (vertical) / 1800 (horizontal); English starts at x 80 / 120.
- LTR engine check (synthetic English words): `videos/_checks/kinetic-ltr/film.ts` (compositions `KineticLtrCheck-vertical`, `-horizontal`).
- Sheets: `videos/_checks/kinetic-ltr/direction-rtl-vertical.png` (before / after), `direction-ltr-vertical.png`, `direction-horizontal.png`, `direction-strike.png`, `direction-stars.png` (S20 / H20 before / after).
- Plugin rebuilt (`plugins/video-skill`, 0.1.1). Committed 55bd090 and pushed to `main` (2026-12-09).

## Earlier: user edits built, style 0.8.0-draft (2026-12-08)
User asked, before the gap fixes: (1) one grid kind, not all at once; (2) remove the small corner text; (3) captions on an arc, the spoken word highlighted at the top, synced; (4) a much lighter grid.
- Grid: one kind per film, default `dots` (r 4, 20 %); lines 9 %, dashed 13 %. Pilot film.ts → `dots`.
- HUD corner text off (progress ticks stay).
- `components/ArcCaption.tsx`: one word wheel for the whole film; each word turns to the top on its onset and wears the chapter marker. Tag chip sits in the arc's bowl. Key-word marking dropped in arc mode (this settles rebuild gap 3).
- Stills: `videos/2026-12-08-dental-booking/keyframes/v04/` (`sheet-v.png`, `sheet-h.png`). Test clip (0–22 s, mastered): `drafts/v04-arc-test.mp4`. Sync check at 8 onsets: `drafts/v04-arc-sync-check.png`.

## Next
- `mint-arch`: push plugin 0.6.0 (on the user's go-ahead), update the installed plugin; the first production video in mint-arch is the real second test.
- `cozy-toon`: update the installed plugin to 0.5.0 (`/plugin marketplace update video-skill`, `/plugin update video-skill@video-skill`, restart Claude Code). The first production video in cozy-toon is the real second test.
- `story-telling`: update the installed plugin (`/plugin marketplace update video-skill`, `/plugin update video-skill@video-skill`).
- Plugin 0.3.0 installed and the workspace `~/Desktop/Skill test` refreshed (2026-12-11). Next: the first real production video in `lowpoly-diorama` (the check a rebuild can't give: a new story).
- Skill (phase 10) **built** (SKILL-PLAN.md → "Built"): generic engine (contract + generated registry; 30/30 stills identical), STYLE-SCHEMA.md + check, specs → scenes tool, make-video skill, plugin build + marketplace (validated), end-to-end test from a fresh workspace (3-scene video to a mastered 1080p final). Git: pushed to the private repo https://github.com/WalidCherifi31/video-skill (2026-12-09). A plugin release = bump `skill/plugin.json` version, `node tools/build-plugin.mjs`, commit, push.
- After approval: render + master full draft v04; then write the remaining rebuild gaps into style.md; then the Skill build.

## Waiting on the user
- **`mint-arch` / plugin 0.6.0:** push the release commit to `WalidCherifi31/video-skill` (on your go-ahead), then update the installed plugin (`/plugin marketplace update video-skill`, `/plugin update video-skill@video-skill`, restart Claude Code); the first production video is the real test.
- **`cozy-toon`:** update the installed plugin to 0.5.0 (`/plugin marketplace update video-skill`, `/plugin update video-skill@video-skill`, restart Claude Code); the first production video is the real test.
- **`story-telling`:** update the installed plugin to 0.4.0 (`/plugin marketplace update video-skill`, `/plugin update video-skill@video-skill`, restart Claude Code). Other open choices: style.md §14.
- **Plugin 0.3.0:** restart Claude Code once so the updated make-video skill loads.
- Nothing for teal-noir: approved and shipped.
- **kinetic-editorial 0.8.0 SFX −65 %**: listen to a draft with the quieter SFX (quiet roles like `count.tick` or a ring under speech may now be hard to hear). Plugin 0.1.2 is pushed.
- **kinetic-editorial 0.7.2 direction fix**: approve the new Arabic anchoring (every scene with a head / foot moved to the right margin) and the LTR check stills; then `text_directions` gets `ltr` (the fix itself is already pushed). Next refactor items: the user's list.
- Decision: in a start-aligned scene, the light star (top of the reading side) sits on the first word of the head (seen in the LTR check L03 / LH03; true in either direction, the pilot avoids it because S20 is centred). Option: a rule that stars only go in centred scenes.
- Noted, not fixed: the `script` (Aref Ruqaa) and `naskh` (Amiri upright) faces have no Latin files, so an English glyph swap or naskh word falls back to another face.
- Load test in your own session: `/plugin marketplace add WalidCherifi31/video-skill`, `/plugin install video-skill@video-skill`, then `/video-skill:make-video` (not yet run: the CLI here is signed out).
- Approve the arc captions / grid / no-HUD look (stills + test clip), or say what to change.
- Grid kind: dots (current default), lines or dashed.
- Key-word gap is settled by the arc; still open from the rebuild: hand offsets (fixed rule vs per-video nudges).
- Icons8 MCP: connected (free plan: PNG only).
- Disk: freed (50 GB). `node_modules` had been removed with the cleanup; reinstalled with `npm ci` from the lockfile (2026-12-08).

## Where things are
- Approved style: `styles/mint-arch/style.md` 0.6.0 (+ `references/`); pilot `videos/2026-12-14-not-in-the-answer/`; study copy `videos/_refs/mint-arch/`
- Approved style: `styles/cozy-toon/style.md` 0.6.0 (+ `references/`); pilot `videos/2026-12-13-one-month-salary/`; study copy `videos/_refs/cozy-toon/`
- New style draft: `styles/story-telling/style.md` (+ `references/`); look test `videos/_checks/story-telling-spike/`
- New style draft: `styles/lowpoly-diorama/style.md` (+ `references/`); 3D spike `videos/_checks/lowpoly-spike/`
- System rules: `DECISIONS.md` · Style: `styles/pictogram-motion/style.md` (version and changelog inside)
- Video: `videos/2026-12-08-dental-booking/` (`film.ts`, `storyboard.md`, `timing/`, `keyframes/`, `drafts/`, `sfx/`)
- Tools: `tools/align.py`, `tools/refine_onsets.py`, `tools/captions.py`, `tools/sfx_peaks.py`, `tools/render-keyframes.mjs`, `tools/master.py`
- Keyframe stills: `node tools/render-keyframes.mjs <compId> <outDir> name:frame ...` (frames = `KEYFRAMES` in film.ts). Contact sheet: built with Pillow (headless Chrome screenshot hangs on this Mac).
- Render a draft: `npx remotion render DentalBooking-vertical <out.mp4> --scale=0.5`, then `python3 tools/master.py <in> <out>`
