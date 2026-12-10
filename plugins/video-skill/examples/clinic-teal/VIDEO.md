# Clinic site that feels like a cinema ad (teal-noir pilot)

| | |
|---|---|
| Style | `teal-noir` 0.6.0-draft (NOT approved: this video is its pilot) |
| Format | vertical first (style creation: 5 vertical keyframes, then 2 horizontal) · rtl · 30 fps |
| Brand | none yet (the script names the demo clinic "Dental Clinic") |
| Inputs | `Script.md`, `vo.mp3` (Kuwaiti Arabic, 41.0 s; copied 2026-12-09) |

## Stages (each needs the user's approval before the next)
- [x] timing
- [x] storyboard v1 (approved 2026-12-09; scene specs come with the keyframes)
- [x] keyframes (vertical K1–K5 + horizontal H1 / H5 approved 2026-12-09)
- [ ] motion draft (540p)
- [ ] sound draft (540p)
- [ ] final (1080p, mastered)

## Log
- 2026-12-09: sound draft v02 approved (user).
- 2026-12-09: sound draft v02 (`drafts/sound-v02-540p.mp4`): music removed and SFX −6 dB (user). 23 SFX files in `sfx/` (the bed file removed). SFX stem −36.4 LUFS, VO −22.3; mastered −14.0 LUFS / −1.5 dBTP; 50 cues on their hits.
- 2026-12-09: motion approved; sound draft v01 (`drafts/sound-v01-540p.mp4`).
  - Kit: new for this style (teal-noir has a bed). 24 Soundza files in `sfx/`: bed "Space Collisions" + 9 new SFX (cinematic whoosh, digital glitch, reverse boom whoosh, cinematic impact, metal skimmer whoosh, classic double whoosh, Canon shutter, card dealing) + 15 reused from the kinetic pilot's approved kit (`from_kit` in the manifest). None AI-generated.
  - Levels: VO −22.3 LUFS, bed −29.3 LUFS (≈ 10 dB under speech), SFX stem −30.4 LUFS (VO + SFX = +0.1 LU over VO, the kinetic target); mix −21.8 → mastered −14.1 LUFS / −1.4 dBTP. All 50 cues within ±50 ms of their hit.
- 2026-12-09: keyframes approved; motion draft v01 (`drafts/motion-v01-540p.mp4`).
- 2026-12-09: storyboard v1 approved; engine built; keyframes v01 K1–K5 rendered (`keyframes/v01/`).
- 2026-12-09: folder made by hand (the style has no template or engine yet); script + VO from the user.
- 2026-12-09: style 0.7.0-draft: `storyboard.md` gets its `## Scene specs` block; `film.ts` now loads `scenes.gen.json` (`fromSpecs`). 0 field differences from the hand-written scenes (kept in `film-handwritten.ts.bak`); 13 stills pixel-identical.
- 2026-12-10: style approved (0.8.0, user). This pilot ships in plugin 0.2.0 as `examples/clinic-teal`.
