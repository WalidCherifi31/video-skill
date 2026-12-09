# STATUS: where we are now

> Read this first in every new session, then `tracking/LOG.md` (history) and `DECISIONS.md` (agreed rules).
> Update this file at the end of every work step: **Now**, **Next**, **Waiting on the user**.

_Last updated: 2026-12-09_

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

## Now: kinetic-editorial refactor, step 2 = SFX level −65 % (2026-12-09, style 0.8.0, plugin 0.1.2)
- Rule: `SFX_LEVEL = 0.35` in `components/sfx.ts` multiplies every SFX cue (≈ −9.1 dB) on top of the video's gains (§11). Skill `sound.md` level check follows the style's target (≈ +0.1 LU over the VO alone).
- Pilot measured: VO −22.2 LUFS, VO + SFX −22.1, SFX alone −35.2. Plugin rebuilt (0.1.2); not committed or pushed yet.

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
- Skill (phase 10) **built** (SKILL-PLAN.md → "Built"): generic engine (contract + generated registry; 30/30 stills identical), STYLE-SCHEMA.md + check, specs → scenes tool, make-video skill, plugin build + marketplace (validated), end-to-end test from a fresh workspace (3-scene video to a mastered 1080p final). Git: pushed to the private repo https://github.com/WalidCherifi31/video-skill (2026-12-09). A plugin release = bump `skill/plugin.json` version, `node tools/build-plugin.mjs`, commit, push.
- After approval: render + master full draft v04; then write the remaining rebuild gaps into style.md; then the Skill build.

## Waiting on the user
- **kinetic-editorial 0.8.0 SFX −65 %**: listen to a draft with the quieter SFX (quiet roles like `count.tick` or a ring under speech may now be hard to hear); then commit + push plugin 0.1.2.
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
- System rules: `DECISIONS.md` · Style: `styles/pictogram-motion/style.md` (version and changelog inside)
- Video: `videos/2026-12-08-dental-booking/` (`film.ts`, `storyboard.md`, `timing/`, `keyframes/`, `drafts/`, `sfx/`)
- Tools: `tools/align.py`, `tools/refine_onsets.py`, `tools/captions.py`, `tools/sfx_peaks.py`, `tools/render-keyframes.mjs`, `tools/master.py`
- Keyframe stills: `node tools/render-keyframes.mjs <compId> <outDir> name:frame ...` (frames = `KEYFRAMES` in film.ts). Contact sheet: built with Pillow (headless Chrome screenshot hangs on this Mac).
- Render a draft: `npx remotion render DentalBooking-vertical <out.mp4> --scale=0.5`, then `python3 tools/master.py <in> <out>`
