# The message at 11 pm (lowpoly-diorama pilot)

| | |
|---|---|
| Style | `lowpoly-diorama` 0.3.0-draft (NOT approved: this video is its pilot) |
| Format | vertical first (style creation: 5 vertical keyframes, then 2 horizontal) · rtl · 30 fps |
| Brand | `brands/dental-clinic/` (Dental Clinic: white-label clinic website + WhatsApp assistant) |
| Inputs | `Script.md` (user, 2026-12-10), `vo.mp3` (Kuwaiti Arabic, 57.05 s; copied from the user's Downloads 2026-12-10) |

## Stages (each needs the user's approval before the next)
- [x] timing
- [x] storyboard v1 (approved 2026-12-10 as proposed: sign «عيادتك», end card button only, morning look added, prices in د.ك)
- [x] keyframes (vertical K1–K5 + horizontal H1 / H5 approved 2026-12-10)
- [x] motion draft (540p): `drafts/motion-v01-540p.mp4` approved 2026-12-10
- [x] sound draft (540p): `drafts/sound-v01-540p.mp4` approved 2026-12-10 (SFX only)
- [x] final (1080p, mastered): `final/clinic-night-message-vertical-1080p.mp4` + `-horizontal-1080p.mp4` approved 2026-12-10

## Log
- 2026-12-10: finals approved (user: "Approve finals"). Pilot film done; second test next.
- 2026-12-10: finals rendered at 1080p, vertical + horizontal, both mastered −14.1 LUFS / −1.5 dBTP (57.07 s). Horizontal split screen fixed first: cards keep their panel (Sara's message flies from the right panel into the clinic panel); 24 horizontal stills checked; vertical K2 / K5 pixel-identical after the change.
- 2026-12-10: sound draft v01 approved (user: "Approve sound"). Final next.
- 2026-12-10: sound = SFX only (user's choice). Sound draft v01: 49 cues (transitions, cards, 22 story actions on their words), 18 Soundza sounds in `sfx/` (4 new: glass breaking, page flip, phone buzz, clock tick; 14 from earlier kits, 5 of them AI-tagged), `sfx/manifest.json` + `SOUNDZA-LICENSE.txt`. SFX stem −34.5 LUFS vs VO −22.0 (≈ 12.5 dB under); every cue's peak within ± 50 ms of its hit. Mastered −14.1 LUFS / −1.5 dBTP. Stem variants `ClinicNight-sfx` / `ClinicNight-vo`.
- 2026-12-10: motion draft v01 approved (user: "Approve motion"). Sound phase next.
- 2026-12-10: motion draft v01 rendered (vertical, VO only, −14.1 LUFS / −1.5 dBTP, 57.07 s) + `drafts/motion-v01-strip.png` (1 fps). All 16 storyboard shots built; shot 09 is two shots (09a tap at night, 09b dissolve to the morning reminder). Transitions: fly 02→03, 07→08, 11→12; dissolve 03→04, 09a→09b, 09b→10, 13→14; split 05→06; moves 04→05, 10→11; cut to white 15→16. Framing fixed in several passes (caption band kept clear of signs, clocks, bubbles, the lamp). «Dental» / «Clinic» caption onsets re-timed (36.36 / 36.80 s, `RETIME`). Approved stills: K1, K2, K5 pixel-identical; K3 and K4 now carry the idle camera drift (≈ 1 % push-in, same composition).
- 2026-12-10: horizontal H1 / H5 approved (user: "Approve H1 and H5"). Motion phase started.
- 2026-12-10: horizontal keyframes H1 / H5 rendered (`keyframes/v01/H1.png`, `H5.png`, `horizontal-sheet.png`); horizontal composition registered. Vertical stills pixel-identical. Waiting on approval.
- 2026-12-10: vertical keyframes v01 K1–K5 approved (user: "Approve keyframes").
- 2026-12-10: engine built; vertical keyframes v01 rendered (`keyframes/v01/` K1–K5 + `contact-sheet.png`; frames in `KEYFRAMES`, `shots.tsx`). Shots 01, 02, 08, 10, 16 built in full; the other 11 are placeholders until the motion phase. Waiting on approval.
- 2026-12-10: storyboard v1 approved (user: "Approve as proposed").
- 2026-12-10: folder made by hand (the style has no template or engine yet). Timing: 93 words, 0.00–56.55 s; phrase starts match the VO's pauses (silencedetect −38 dB). Sub-0.11 s onset gaps inside some phrases (مسج من سارة, مو لأن شغلك, لين آخر…), as in the earlier pilots: action words get checked in the motion phase. Storyboard v1 written: 16 shots, 4 chapters, K1–K5 proposed.
