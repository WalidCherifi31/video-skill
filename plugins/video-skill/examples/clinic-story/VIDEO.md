# The empty chair (story-telling pilot)

| | |
|---|---|
| Style | `story-telling` 0.3.0 (approved 2026-12-13 on this pilot) |
| Format | vertical first (5 vertical keyframes, then 2 horizontal) · rtl · 30 fps |
| Brand | `brands/dental-clinic/` by default: the script names no brand, but its offer matches the last Dental Clinic video (see storyboard, question 2) |
| Inputs | `Script.md` (user, 2026-12-12), `vo.mp3` (Kuwaiti Arabic, 91.45 s; copied from the user's Downloads) |

## Stages (each needs the user's approval before the next)
- [x] timing
- [x] storyboard v1 (approved 2026-12-12 as proposed)
- [x] storyboard v2, voice first (approved 2026-12-12)
- [x] vertical keyframes K1–K8 v06 (approved 2026-12-12; v04 was sent back)
- [x] horizontal keyframes 01 / 27, h02 (approved 2026-12-12)
- [x] motion draft v01 (540p), `drafts/motion-v01-540p.mp4`: approved 2026-12-13
- [x] sound draft v02 (540p), `drafts/sound-v02-540p.mp4`: approved 2026-12-13
- [x] final (1080p, mastered): `final/empty-chair-vertical-1080p.mp4` + `-horizontal-1080p.mp4`, approved 2026-12-13

## Log
- 2026-12-12: folder made by hand (no engine or template yet). Timing: `tools/timing.sh`, then the new `styles/story-telling/tools/timing-fine.py`: 163 words, 0.00–91.10 s, words shown under 0.15 s fell from 40 to 10 (word sync still to be verified with sync strips in the motion phase). Storyboard v1 written: 27 shots.

- 2026-12-12: storyboard approved. Film engine + `shots.tsx` (the street, 27 cameras; shots 01, 07, 17, 19, 27 built in full) + `film.ts`. Keyframes v01–v04 (`sh render-keys.sh <version>`): v04 = K1 @86, K2 @731, K3 @1614, K4 @1792, K5 @2739, plus `contact-sheet.png`. Differences from the storyboard: the sets tip **sideways** (not backwards) because a backward fall is invisible from this camera; the gray wire already shows in 01.
- 2026-12-12: storyboard v2 approved. `shots.tsx` rebuilt: 01, 07, 11, 17, 19, 21, 25, 27 in full, the rest camera only (old version: `keyframes/v04/shots.v04.txt`). Keyframes v05 → v06, `keyframes/v06/review-sheet.png`. Frames: K1 16/80, K2 657/729, K3 1028/1108, K4 1562/1612, K5 1764/1799, K6 1996/2120, K7 2478/2541, K8 2690/2738.
- 2026-12-12: vertical keyframes v06 approved. Horizontal H1 (01) and H8 (27), start + end: `sh render-wide.sh h02`, `keyframes/h02/contact-sheet.png`. `keyframes/v07/` = the approved vertical frames with clean ground floors (grass showed through them); before that fix 15 of 16 frames were pixel-identical to v06 (K8a differs by the small phone change made after it was rendered).
- 2026-12-12: horizontal keyframes approved. The other 19 shots drawn, motion draft v01 (vertical, 540p, voice only, −14 LUFS). Word times: 3 short words (ثاني, صج twice) moved 0.05–0.11 s later, onto their sound. First render corrected before showing: website in 22 no longer on screen before its word, label on the other clinic in 12, dots in the empty speech bubble in 06, no action starts before its word. Horizontal layouts of the other 25 shots are not written yet.
- 2026-12-13: motion approved. Sound draft v02: 22 sounds in `sfx/` (19 reused from approved kits, 3 new from Soundza: book drop, terminal beep, phone on wood; 5 of the reused are AI-made on Soundza). 52 story cues in `shots.tsx` `ACTIONS`, grammar cues found by the style. Effects about 12 LU under the voice; two levels fixed before showing: the rise thump played at 1.0 instead of 0.3, and the files landing in 03 (0.6 → 0.33) covered «شغل». Final −14.0 LUFS, −1.5 dBTP.
- 2026-12-13: sound approved. Finals at 1080p, vertical + horizontal, both −14.0 LUFS / −1.5 dBTP, 91.47 s. Horizontal: 01 and 27 keep their own layouts (h02, approved); the other 25 shots are boxed (style §2), checked on a still per shot (`keyframes/h03/`). Caption fix on the way: boxed shots had lost their caption.
- 2026-12-13: finals approved; no second test (user's choice). The style is approved on this pilot, which ships in plugin 0.4.0 as `examples/clinic-story`.
