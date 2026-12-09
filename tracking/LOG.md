# LOG: what was done, newest first

Each entry: date · what changed · where · outcome / approval.

## 2026-12-10: teal-noir 0.8.0 approved; plugin video-skill 0.2.0
- User: "Approve second test". teal-noir → 0.8.0, status approved, text_directions [rtl]; §14 items 5–6 settled from the pilot (Arabic faces; headline on the reading side).
- Skill phase: `tools/build-plugin.mjs` ships one example per style (`clinic-teal` = the teal pilot with its sfx kit, backups left out); `skill/make-video` SKILL.md + sound.md made style-neutral; `styles/teal-noir/tools/scene-frames.mjs`; plugin 0.2.0 built (12.5 MB), marketplace validation passes. Unpacked-plugin check: typecheck clean, teal example stills S01/S06/S12 pixel-identical to the pilot. DECISIONS.md "Styles offered" and "Repo contents" updated. User: "commit and push": committed `3cd012c`, pushed to `main`.

## 2026-12-09: teal-noir 0.7.0-draft: rebuild gaps written in, re-run
- User: "Yes, fix and re-run".
- Style: §15 storyboard template + spec grammar (`tools/specs.mjs`, `components/specs.ts`, `templates/film.ts`); §5b rules (italic colour, light lead-in, merged box, sizes, satellites, bracket, offset), §7 entrance by transition + object and the floor as a spec-writing default, §9 first-scene clock, §11 sound brief with gains. Rules checked on the pilot's 13 scenes (2 exceptions left to the spec). No existing component changed.
- Check A: the pilot's spec block → 0 field differences; pilot `film.ts` switched to `fromSpecs` (hand-written kept as `film-handwritten.ts.bak`); 13 stills pixel-identical. `new-video.mjs` scaffolds teal-noir (throwaway folder, deleted).
- Check B (rules alone, run 2): 12 field differences (vs ≈ 40 in run 1): satellite places, S04 bracket + S12 offset (named exceptions), S04/S05 action floors. SFX −36.4 LUFS = pilot, 42/42 onsets. 4/13 stills pixel-identical. Caveat: rules fitted to this pilot; the first new-topic teal-noir video proves them. Waiting on the user (approve the second test → Skill phase).

## 2026-12-09: teal-noir rebuild test run
- `videos/2026-12-09-clinic-cinematic-site-rebuild/`: fresh timing identical to the pilot (0 ms); `film.ts` from the storyboard table + style.md with default rules L1–L7, sound book from §11 with L8–L9; no component edits.
- Result: scenes, transitions, objects, ghosts, length identical; 16/19 action times; 20 type tokens differ (13 italic colours, 3 roles, 2 sizes, 2 merged boxes), satellites, 3 brackets, 3 entrances, 3 offsets; SFX stem −1.7 dB. `REBUILD-REPORT.md` lists 13 gaps (main: no §15 template / scene specs; no `templates/film.ts`). Draft `drafts/rebuild-540p.mp4` (−14.0 LUFS). Waiting on the user.

## 2026-12-09: teal-noir second test = rebuild from the same VO
- User chose a clean rebuild from the same clinic script + VO (DECISIONS.md), as for the other two styles.

## 2026-12-09: teal-noir sound draft v02 approved
- User: "Approve sound". All pilot stages approved (storyboard, keyframes, horizontal, motion, sound). Next: the second test (DECISIONS.md rule 5).

## 2026-12-09: teal-noir 0.6.0-draft: sound draft v02 (SFX only)
- User on v01: "remove the music and reduce the sfx volume". Removed the bed from the style (`film.music`, `BED`, `bedVolume`) and the video (bed file, manifest, licence line, `bed` stem variant). `SFX_LEVEL` 0.5 → 0.25 (−6 dB): SFX stem −30.4 → −36.4 LUFS; VO + SFX adds < 0.1 LU.
- Rendered `drafts/sound-v02-540p.mp4`, mastered −14.0 LUFS / −1.5 dBTP; 50 cues on their hits. Waiting on approval.

## 2026-12-09: teal-noir 0.5.0-draft: sound draft v01
- Bed chosen by measurement from 3 non-AI Soundza tracks (steadiness, 1–4 kHz energy vs VO): "Space Collisions" from 26.0 s. 9 new SFX downloaded, 15 reused from the kinetic kit.
- `components/sfx.ts`: roles, hits per transition (`cutHit`), object `ACTIONS`, end dive whoosh + impact, ducked bed (`bedVolume`). Stem variants `sfx` / `bed` / `vo` in film.ts.
- Checks: 50 cues within ±50 ms; bed raised 0.2 → 0.3 (13 → 10 dB under speech); the end tail was cut by the last frame → 0.3 s fade. Mastered −14.1 LUFS. Waiting on approval.

## 2026-12-09: teal-noir motion draft v01 approved; sound phase started
- User: "Approve motion". Next: music bed + SFX (Soundza), sound draft for approval.

## 2026-12-09: teal-noir 0.4.0-draft: motion draft v01
- Built the 8 remaining objects, 7 transitions (whip, slide, teal wipe + grid flash, mosaic, zoom, fly, scatter) + end dive, camera push-in. Stills of all 13 scenes checked; fixed S03 stack size and S13 bracket over the caption.
- Rendered `drafts/motion-v01-540p.mp4` (VO only, mastered −14.0 LUFS). Strips: wipes were under the caption line and the end sphere popped in → fixed, re-rendered. 13 transitions + 16 actions checked (all on their word). Waiting on approval.

## 2026-12-09: teal-noir horizontal H1 / H5 approved; motion phase started
- User: "Approve horizontal". All style-creation keyframes approved (5 vertical + 2 horizontal).

## 2026-12-09: teal-noir vertical keyframes v01 approved; horizontal H1 / H5 rendered (0.3.1-draft)
- User: "Approve keyframes" (K1–K5). Horizontal layout built: text column centred on the object, 760 px stage, ghost word inside the stage, satellites relative to the object. H1 + H5 + `horizontal-sheet.png` in `keyframes/v01/`; vertical K1 / K5 re-rendered pixel-identical. Waiting on approval.

## 2026-12-09: teal-noir 0.3.0-draft: engine + vertical keyframes v01
- User approved storyboard v1. Built the engine (index, film, ground, type with caption line, 5 code objects, 14 satellite icons), picked Cairo + Amiri Bold Italic, drew the «دنتل كلينك» mark in code (`brands/dental-clinic/`). Pilot `film.ts` with all 13 scenes' type; objects for K1–K5.
- Rendered K1–K5; first pass fixed before showing (object size, caption position + balanced chunks, K2 fold, K3 header, K5 avatar overlap). Contact sheet `keyframes/v01/contact-sheet.png`. Waiting on approval.

## 2026-12-09: teal-noir 0.2.0-draft: choices settled, pilot storyboard v1
- User answered style.md §14 choices 1–4 (all the recommended options): headline + full caption line, code-first objects with one Icons8 3D set for gaps, ghost word = scene key word, music bed + SFX. style.md → 0.2.0-draft.
- User sent a new script + Kuwaiti Arabic VO (41 s, cinematic clinic website). Pilot folder `videos/2026-12-09-clinic-cinematic-site/`, timing run (75 words). Storyboard v1 written (13 scenes, 4 chapters, K1–K5). Waiting on approval.

## 2026-12-09: new style `teal-noir` 0.1.0-draft from a reference video
- User: "add a new style from the attached video". Reference (58.5 s, vertical, English VO + music) analysed frame by frame: 1 s sheet, full-size stills, 0.1 s transition strips, colours and grid measured, loudness measured (−14.3 LUFS, music bed ≈ 3 dB under speech), VO transcribed for pace only (not stored).
- Written: `styles/teal-noir/style.md` (all STYLE-SCHEMA sections; TBD where the pilot decides) and `references/` (6 frame sheets). The reference's ghost word is the creator's branding: the device is adopted, the word is not.
- Conflicts with system rules left as open choices (§14): key-phrase type vs full captions, 3D/photo objects vs code + Icons8 + no AI images, ghost word, music vs SFX only. Waiting on the user's answers and a pilot VO.
- User: the teal-noir pilot uses a **new** script + VO (they will send it), not the dental VO.

## 2026-12-09: kinetic-editorial 0.8.0: SFX −65 % (plugin 0.1.2)
- User asked for a rule in the production style: SFX volume −65 %. `SFX_LEVEL = 0.35` in `components/sfx.ts` (`planKCues`) multiplies every cue's amplitude (≈ −9.1 dB) on top of the video's gains; style.md §11 + changelog, `skill/make-video/sound.md` level check now points to the style's target.
- Pilot measured (DentalKinetic-sfxcheck): VO −22.2 LUFS, VO + SFX −22.1 (+0.1 LU, was +0.6), SFX alone −35.2. Plugin rebuilt (0.1.2), typecheck clean. Committed 31e4389, pushed to `main`.

## 2026-12-09: kinetic-editorial 0.7.2: RTL / LTR anchoring fix (plugin 0.1.1)
- User asked to refactor the production style; first issue: Arabic text anchored on the left. Cause: the head / foot wrapper in `KineticFilm.tsx` had no `direction`, so `flex-start` = left and the shrink-wrapped phrase sat at the column's left edge. Fix: the wrapper takes the film's direction. Also: strike bar grows from the reading start; four-point stars mirror in RTL; push comment corrected (motion unchanged).
- Checked: before / after stills of the Arabic pilot (S01, S02, S04, S06, S10, S13, S20, H06, H20) with margins measured; new LTR engine check `videos/_checks/kinetic-ltr` (vertical + horizontal, synthetic English words). style.md §2 anchoring rule + changelog; plugin rebuilt. Waiting on approval.

## 2026-12-09: pushed to GitHub
- User: "create new repo and push". Private repo created with gh: https://github.com/WalidCherifi31/video-skill, `main` pushed. Plugin README install line filled in (`/plugin install video-skill --marketplace WalidCherifi31/video-skill`); marketplace validation passes without warnings.

## 2026-12-09: Skill approved, first commit
- User approved the build. `git init` (branch `main`), `.gitignore` widened to leave out every `keyframes/` folder. First commit `9fa5793`: 202 files (library, engine, skill, built plugin, marketplace, kinetic pilot without renders). Push waits for the user's private GitHub repo.

## 2026-12-08: Skill built (plugin video-skill 0.1.0)
- User approved SKILL-PLAN.md. Built: `src/contract.ts` + `tools/register.mjs` + generic `Root.tsx` (30/30 stills identical); `STYLE-SCHEMA.md` + `tools/check-style.mjs` (numbering of the existing styles kept); kinetic-editorial 0.7.1 (front matter, `tools/specs.mjs`, `components/specs.ts`, `tools/scene-frames.mjs`, `templates/film.ts`); engine tools `new-video.mjs`, `timing.sh`, `contact-sheet.py`; skill `skill/make-video/`; `tools/build-plugin.mjs` → `plugins/video-skill/`; `.claude-plugin/marketplace.json`; `.gitignore`. `claude plugin validate` passes.
- End-to-end test in a fresh workspace: 3-scene video, every stage through a mastered 1080p final. Fixed: `fromSpecs` colour bug (black title text), `--update` reinstalling packages. Not tested: skill loading in a session (CLI signed out), Soundza download. Waiting on the user: approve, then git init + commit.

## 2026-12-08: Skill phase started
- User: "Start the Skill". Decided: plugin + marketplace in a private GitHub repo; libraries in this project; approved styles only; scope = make a video; the kinetic pilot ships as the example (DECISIONS.md). Plan written: `SKILL-PLAN.md`. Waiting on approval.

## 2026-12-08: kinetic-editorial: second test approved, style approved
- User: "Approve second test". `styles/kinetic-editorial/style.md` → 0.7.0, status approved (keyframes, motion, sound, second test). Next: Skill phase, or finish pictogram-motion's open items first (user's call).

## 2026-12-08: kinetic-editorial: one-group rule fixed, scene specs are the contract
- User: "Yes, fix the rule". `style.md` → 0.6.1-draft: with an object, a one-group phrase is split around it (never all in the head). DECISIONS.md: a video's storyboard scene specs are the contract; film.ts is built from them; style rules only give defaults.
- Rebuild S18, S21–S23 re-derived: no empty bottoms, S21 no longer shrunk; layout diffs vs pilot 10/21 (was 12). Stills, `keyframes/one-group-fix.png`, draft `drafts/rerun-0.6.1-540p.mp4` (−14.1 LUFS / −1.5 dBTP).
- `node_modules` was missing after the disk cleanup; reinstalled with `npm ci` (lockfile). Waiting on the user: approve the second test.

## 2026-12-08: kinetic-editorial: rebuild gaps written in, re-run
- User: "Yes, fix and re-run". `style.md` → 0.6.0-draft (§5b scene type design: sense-group lines, sizes, colour accents, roles, numbers, strike; §7 action word + 0.2 s floor; §9 tail; §11 sound brief; §15 storyboard template). Auto-fit (`fitLine`) in `Kinetic.tsx`; the pilot's 23 stills stay pixel-identical. Pilot `storyboard.md` gets a scene-spec block per scene.
- Check A, round trip (scenes parsed back from the specs): 0 differences. Check B, re-run from the rules + the original table only: structure identical, 18/23 actions, 24 type tokens and 12/21 layouts differ (first run 26 and 13), no overflow. Visual defect from "one group → all in the head" (S18, S21–S23). First run archived in `archive-0.5.0/`. Draft `drafts/rerun-0.6.0-540p.mp4` (−14.1 LUFS / −1.5 dBTP). Waiting on the user.

## 2026-12-08: kinetic-editorial: rebuild test run
- `videos/2026-12-08-dental-booking-kinetic-rebuild/`: new timing (matches the pilot to ≤ 3 ms), `film.ts` from the storyboard + style.md with written default rules L1–L5, no component edits. Draft `drafts/rebuild-540p.mp4` (−14.1 LUFS / −1.3 dBTP), stills + `keyframes/compare-pilot.png`.
- Result: structure identical (scenes, grounds, transitions, 23 objects, title boxes, length); 4 action times differ; 26 type tokens differ; S04 and S12 overflow the frame. `REBUILD-REPORT.md` lists 9 gaps, mainly the type design (line layout, sizes/fit, colour accents, roles). Waiting on the user.

## 2026-12-08: kinetic-editorial: second test = rebuild; Icons8 object source
- User chose a clean **rebuild** from the same dental script + VO for the second test (DECISIONS.md).
- Object source: user chose code + Icons8. Icons8 account is on the free plan (PNG only, no SVG); 3D sets lack the film's subjects. Comparison sheet `styles/kinetic-editorial/references/icons8-compare.png`. User chose: **Icons8 only for missing subjects, set Liquid Glass Color**. Built `objects/icon.tsx` (+ `icon` sound actions); engine check `videos/_checks/kinetic-icon/` (pop, glow, slash verified). Style → 0.5.0-draft.

## 2026-12-08: kinetic-editorial: sound draft v02 approved
- User approved sound draft v02. Next: the second test (DECISIONS.md rule 5).

## 2026-12-08: kinetic-editorial: sound draft v02
- `styles/kinetic-editorial/components/sfx.ts` (roles + timing), cues rendered in `KineticFilm.tsx` from `film.sound`. 8 new Soundza SFX + 11 reused from the pilot in `videos/2026-12-08-dental-booking-kinetic/sfx/` (manifest, licence, peaks). SFX-only check composition `DentalKinetic-sfxcheck`.
- Levels balanced on the SFX-only render (thumps down, ticks / glows / keys up): mix +0.6 LU over the VO; desk-phone ring raised to be heard under speech. Cue check: 86 planned cues all audible at their hit. Draft `drafts/sound-v02-540p.mp4` mastered −14.1 LUFS / −1.4 dBTP. Style → 0.4.0-draft. Waiting on approval.

## 2026-12-08: kinetic-editorial: motion v01 approved, sound phase started
- User approved motion draft v01. Music: **SFX only, no music bed** (user's choice); style §11 updated.

## 2026-12-08: kinetic-editorial: motion draft v01
- 18 more objects in `objects/more.tsx` (each acts on its word); all 23 scenes designed in `film.ts`; transitions in `KineticFilm.tsx` (zoom, cut on ground change, push / swipe alternating) and idle drift. Scene 09 title box split into 3 lines (overflow). Push / swipe lead 0.1 → 0.22 s (the next phrase overlapped the outgoing scene). Action sync sheet `drafts/motion-v01-sync-check.png`: 10 actions on their words.
- Draft `drafts/motion-v01-540p.mp4` (VO only, mastered −14.1 LUFS / −1.5 dBTP, 64.4 s); strips `drafts/motion-v01-strips-1.png`, `-2.png`. Style → 0.3.0-draft. Waiting on approval.

## 2026-12-08: kinetic-editorial: horizontal keyframes approved
- User approved H1, H5 and started the motion phase.

## 2026-12-08: kinetic-editorial: horizontal keyframes H1, H5
- Horizontal layout in `KineticFilm.tsx` (column on the reading side, stage on the other, type ×0.8); ground decorations scale with the short side (vertical frames unchanged, checked pixel for pixel). Composition `DentalKinetic-horizontal`. Waiting on approval.

## 2026-12-08: kinetic-editorial: keyframes v01 approved
- User approved K1–K5 (vertical). Next phase: 2 horizontal keyframes (H1, H5).

## 2026-12-08: kinetic-editorial: storyboard v1 + keyframes v01
- User chose the dental Arabic VO for the new style's pilot. Arabic fonts added (Lalezar, Amiri italic, Aref Ruqaa, Unbounded; devDependencies). Engine built in `styles/kinetic-editorial/components/`. Storyboard v1 (23 scenes, 5 keyframes) and keyframes v01 rendered. Style → 0.2.0-draft. Waiting on approval.

## 2026-12-08: New style `kinetic-editorial` from a reference video
- User sent a reference clip (Downloads, 17.9 s, 720×1280) and asked to adopt its style as a new style. Analysed: two grounds (white / light gray) with a fine grid and soft arcs, word-by-word kinetic type mixing heavy condensed grotesque + italic serif + wide display, glossy pseudo-3D objects and photo cut-outs, dotted selection boxes, count-up with glow, transitions (zoom-through, hard cut with ground switch, push left, swipe up), VO + music bed + SFX (−13.2 LUFS).
- Created `styles/kinetic-editorial/style.md` 0.1.0-draft and `references/` (frame sheets only). Open choices in §14.

## 2026-12-08: User edits: one grid kind, lighter grid, no corner text, arc captions
- Grid one kind per film (default dots) at about half the opacity; HUD corner text removed; new `ArcCaption.tsx` (word wheel, spoken word upright at the top with the marker, on its onset). Style → 0.8.0-draft; DECISIONS caption line updated.
- Stills `keyframes/v04/`, test clip `drafts/v04-arc-test.mp4` (0–22 s, mastered), sync check `drafts/v04-arc-sync-check.png`. Waiting on approval.

## 2026-12-08: Second test = rebuild from the same script + VO
- User chose the same script and voice-over for the second test; DECISIONS.md amended (clean rebuild from style.md + tools, no component edits).
- `videos/2026-12-08-dental-booking-rebuild/`: new timing (identical to the pilot), film.ts derived from the approved storyboard + style rules, sounds copied from the pilot. Draft `drafts/rebuild-540p.mp4` mastered (−14.0 LUFS, −1.4 dBTP); 24 keyframes + comparison sheet.
- Result: engine reproduces the film; `REBUILD-REPORT.md` lists 9 style.md gaps. Pilot storyboard chapter headers fixed (v1 palette names).

## 2026-12-08: Draft v03 approved
- User approved the full motion + sound draft `drafts/v03-540p.mp4`. Pilot moves to the second-VO test.

## 2026-12-08: Keyframes v03 approved; full draft v03 (motion + sound)
- User: "Approve, finish all" (keyframes v03, morph look, proposed morph pairs).
- Morph shapes for all 24 pictograms; quick morph on scenes 05, 06, 22, 24; storyboard pairs table corrected to match the code (05→06 wallet → head, 07→08, 19→20, 20→21, 21→22).
- 8 Soundza sounds added (lock, ring, crowd, sit, send, reveal, fill, book; none AI-tagged) with peaks and licence entries; share = soft air whoosh at lower gain.
- Sound fixes before the final render: the ring starts on scene 14 and fades before the slash (was starting 0.46 s early under scene 13); calendar `fill.done` mapped to pop.
- Rendered and mastered `drafts/v03-540p.mp4`: −14.0 LUFS, −1.4 dBTP; raw mix +0.2 LU over the VO alone. Strips of all 23 morphs checked (`drafts/v03-morph-strips-1/2.png`). Style → 0.7.1-draft.

## 2026-12-08: R2 choices built (morph, one ground, vivid colours)
- User chose option B (shape morph), asked for one plain background (gray / off-white) and flashy illustration colours.
- tokens.ts: grounds + Pop hues; Card: no disc / band, ink captions, `markerFor`; Film: every change = `morph`; `morph.ts` (collapse → carrier travel → grow); sfx role `cut.morph`; chapter hues renamed in film.ts; white-on-ground fixes (bubbles → `disc`, patient figure → ink, share tile → accent).
- Rendered keyframes v03 (24 + H08/H21), ground comparison, two morph test clips. Style → 0.7.0-draft; DECISIONS, storyboard v3 (morph pairs table) updated.

## 2026-12-08: Refactor R2 started
- User asked for: grid backgrounds (continuous lines, dotted lines, dots on crossings, all with opacity); continuous scene-to-scene illustration motion (wants options to choose from); Icons8 as an illustration source.
- Built `components/Grid.tsx` + `grid` film option; rendered S01/S15/S17/S21 in every kind → `keyframes/grid-test/grid-compare.png`. Showed four continuity options (A canvas+camera, B morph, C zoom-through, D one stage). Style → 0.6.0-draft (grid §3, Icons8 §6); DECISIONS #7 updated.
- Keyframes v02 were not approved before R2; they will be superseded by v03.

## 2026-12-08: Refactor R1 built, keyframes v02 shown
- Style → 0.5.0-draft (§5 full captions, §6 one illustration per idea + muted-read test, §11 rules-only sound, components). `DECISIONS.md` updated (captions, illustrations, per-video sounds).
- Full captions from `timing/captions.json`; 24 scenes, every start and action on a spoken word; 12 new pictograms; SFX moved out of the style into `videos/2026-12-08-dental-booking/sfx/`.
- Keyframes v02 rendered: `keyframes/v02/S01–S24.png`, `H08.png`, `H21.png`, `contact-sheet.png`. Waiting on the user's approval.

## 2026-12-08: Refactor R1 started
- User asked for: (1) per-video, per-scene SFX from the Soundza MCP instead of a fixed palette in the style; (2) full voice-over captions; (3) illustrations chosen from the script so the story reads without sound. Then keyframes again for approval.
- Sound draft v02 / v02-actions were never chosen; the refactor supersedes them.

## 2026-12-08: Sound draft v02
- 15 Soundza SFX downloaded (Soundza Standard License). `components/sfx.ts` placed cues from the transition plan and action times. `tools/master.py` masters to −14 LUFS / ≤ −1 dBTP (measured on the final MP4).
- Drafts: `drafts/v02-540p.mp4` (transitions only), `drafts/v02-actions-540p.mp4`. Both measured −14.1 LUFS, about −1.5 dBTP.

## 2026-12-08: Motion draft v01 (approved)
- Transitions engine (rows / columns / quarters / push / whip / chapter flash), whip track through the pain chapter, icon-wall pull-back, 13 new pictograms, brand passed in per video.
- `drafts/v01-540p.mp4`; reference copy `styles/pictogram-motion/references/motion-v01-540p.mp4`.

## 2026-12-08: Horizontal keyframes H1, H5 (approved)

## 2026-12-08: Vertical keyframes v01 K1–K5 (approved)

## 2026-12-08: Pilot setup
- Grilling → `DECISIONS.md`. Whisper large-v3-turbo timing, script alignment (`tools/align.py`), onset refinement (`tools/refine_onsets.py`). Storyboard v1 approved.
