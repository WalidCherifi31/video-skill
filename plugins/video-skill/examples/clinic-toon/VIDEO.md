# راتب شهر واحد / One month's salary (cozy-toon pilot)

| | |
|---|---|
| Style | `cozy-toon` 0.6.0 (approved 2026-12-13 on this pilot) |
| Format | vertical first (5 vertical keyframes, then 2 horizontal) · rtl · 30 fps |
| Brand | none named in the script (a website offer to clinic owners; no logo needed) |
| Inputs | `Script.md` (user, 2026-12-13), `vo.mp3` (Kuwaiti Arabic, female voice, 87.41 s; copied from the user's Downloads) |

## Stages (each needs the user's approval before the next)
- [x] timing
- [x] storyboard v1 (`storyboard.md`): approved 2026-12-13 as proposed
- [x] vertical keyframes K1–K5 (v02): approved 2026-12-13
- [x] horizontal keyframes 01 / 19 (h01): approved 2026-12-13
- [x] motion draft (540p): approved 2026-12-13
- [x] sound draft (540p): approved 2026-12-13
- [x] final (1080p, mastered): `final/one-month-salary-vertical-1080p.mp4` + `-horizontal-1080p.mp4`, approved 2026-12-13

## Log
- 2026-12-13: folder made by hand (the style has no templates yet). Timing: `tools/timing.sh … ar`, then `styles/story-telling/tools/timing-fine.py` (one-word captions need the fine pass): 168 words, 0.11–86.90 s; 6 words under 0.15 s (they pair on screen). «٧٥٠» and «دينار» moved by hand onto their sound (62.11 / 63.03 s; the fine pass had 750 starting in the pause). Voice pitch ≈ 239 Hz: a woman's voice. Storyboard v1 written: 19 shots, K1–K5 = 01, 04, 09, 12, 15. Waiting on approval.
- 2026-12-13: storyboard v1 **approved as proposed** (user): cast as written (no dishdasha), two places joined by dissolves, no end card.
- 2026-12-13: film engine + `shots.tsx` (01, 04, 09, 12, 15 in full; the other 14 have place, camera and cast only) + `film.ts` (composition `OneMonthSalary-vertical`). Keyframes: v01 → fixes (arm across DR2's face, bubbles too small in wide shots, orbit too high, thumb off frame, month unreadable) → **v02**: `keyframes/v02/` K1 @145, K2 @525, K3 @1098, K4a @1647 / K4b @1668 (before / after the messages go), K5 @2034, `sheet.png`. Waiting on approval.
- 2026-12-13: vertical keyframes v02 **approved** (user: "Approve keyframes").
- 2026-12-13: shot 19 built in full. Horizontal (boxed, style §2): `keyframes/h01/` H1 @145 (01), H5a @2545 / H5 @2610 (19), `horizontal-sheet.png`; vertical 19 `V19a`, `V19`. Approved K1 re-rendered after the room was widened: differs only in the light beam (≤ 20/255). Waiting on approval.
- 2026-12-13: horizontal keyframes h01 **approved** (user: "Approve horizontal").
- 2026-12-13: all 19 shots built (`shots.tsx`); stills of the new shots in `keyframes/m01/`. Approved keyframes re-rendered and diffed (`keyframes/regress/`): K1, K3, K4a, K4b, K5, H1, H5 identical; K2 identical after restoring the sofa curve (≈ 900 outline pixels differ by anti-aliasing). Motion draft v01 rendered (`drafts/motion-v01-540p.mp4`, 87.4 s, 540 × 960, mastered −14.0 LUFS / −1.5 dBTP); caption sync checked at 10 word onsets. Waiting on approval.
- 2026-12-13: motion draft v01 **approved** (user: "Approve motion").
- 2026-12-13: sound draft v01: `sfx/` (20 Soundza sounds: 18 reused from approved kits, 2 new: Puff Of Smoke, Cartoon Quick Zip; 4 of the reused are AI-made per Soundza: soft air whoosh, soft low whoosh, soft bell, chat ping), 119 cues (style-placed + `ACTIONS`). `drafts/sound-v01-540p.mp4` mastered −14.0 LUFS / −1.5 dBTP; effects stem `drafts/stem-sfx.wav` −35.8 LUFS against voice −22.3 (≈ 13.5 dB under). Waiting on approval.
- 2026-12-13: sound draft v01 **approved** (user: "Approve sound").
- 2026-12-13: finals `final/one-month-salary-vertical-1080p.mp4` (1080 × 1920) + `-horizontal-1080p.mp4` (1920 × 1080), 87.4 s, both −14.0 LUFS / −1.5 dBTP; check frames at 4.5 / 27.25 / 55.46 / 86.32 s. Waiting on approval.
- 2026-12-13: finals **approved** (user: "Approve finals").
- 2026-12-13: no second test (user: "Skip, approve style"). The style is approved on this pilot, which ships in plugin 0.5.0 as `examples/clinic-toon`.
