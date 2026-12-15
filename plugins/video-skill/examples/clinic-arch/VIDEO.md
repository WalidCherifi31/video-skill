# ما طلعت بالجواب / Not in the answer (mint-arch pilot)

| | |
|---|---|
| Style | `mint-arch` 0.3.0-draft |
| Format | vertical first (5 vertical keyframes, then 2 horizontal) · rtl · 30 fps |
| Brand | none named in the script (a website offer to clinic owners, as the cozy-toon pilot; no logo needed) |
| Inputs | `Script.md` (user, 2026-12-14), `vo.mp3` (Kuwaiti Arabic, female voice ≈ 232 Hz, 81.14 s; copied from the user's Downloads) |

## Stages (each needs the user's approval before the next)
- [x] timing
- [x] storyboard v1 (`storyboard.md`): approved 2026-12-14 as proposed
- [x] vertical keyframes K1–K5 (v01): approved 2026-12-14
- [x] horizontal keyframes 02 / 19 (h01): approved 2026-12-14
- [ ] motion draft (540p)
- [ ] sound draft (540p)
- [ ] final (1080p, mastered)

## Log
- 2026-12-14: folder made by hand (the style has no templates yet). Timing: `tools/timing.sh … ar`, then `styles/story-telling/tools/timing-fine.py` (word-by-word reveal needs the fine pass): 134 words, 0.09–80.76 s; 4 words under 0.15 s; no word starts inside a pause; fine onsets checked against `silencedetect` pauses round 14–18 s (the coarse track had «لأن» 0.7 s early). Storyboard v1 written: 19 scenes, chapters ① ② ③, K1–K5 = 02, 04, 09, 11, 16; every script word in the headlines (checked by diff). Waiting on approval.
- 2026-12-14: storyboard v1 **approved as proposed** (user): cast as written (no dishdasha), chips ①–③, «موقع» end card.
- 2026-12-14: engine built (style 0.2.0-draft); `shots.tsx` (storyboard as data: HEADS, SCENES, CHAPTERS; 02, 04, 09, 11, 16 in full, the rest stage + cast only) + `film.ts` (composition `NotInTheAnswer-vertical`). Keyframes **v01** `keyframes/v01/` K1 @175 (02), K2 @415 (04), K3 @1052 (09), K4 @1350 (11), K5 @2112 (16), `contact-sheet.png`, `compare-reference.png`; first pass fixed (stamp off the face, tooth mark, clipped doctor faces, podium wider than the arch). Waiting on approval.
- 2026-12-14: vertical keyframes v01 **approved** (user: "Approve keyframes").
- 2026-12-14: scene 19 (end card) built; horizontal layout (style 0.3.0-draft); composition `NotInTheAnswer-horizontal` registered. `keyframes/h01/` H1 @175 (02), H5 @2415 (19), `horizontal-sheet.png`, vertical end card `V19.png`. Approved K1–K5 re-rendered after the engine change: byte-identical. Waiting on approval.
- 2026-12-14: horizontal keyframes h01 **approved** (user: "Approve horizontal").
- 2026-12-14: all 19 scenes built; motion draft v01 `drafts/motion-v01-540p.mp4` (82.6 s, vertical 540p, voice only, −14.0 LUFS / −1.5 dBTP). Scene stills `keyframes/m01/`. Checked: 18 cuts and 28 action words on their sound; fixed the empty question bubble in 03, the «نص مكتوب» chip on the phone (08), the AI card at the edge (14). Waiting on approval.
- 2026-12-14: motion draft v01 **approved** (user: "Approve motion"). Next: sound draft.
- 2026-12-14: sound draft v01 `drafts/sound-v01-540p.mp4` (voice + soft UI SFX, −14.0 LUFS / −1.5 dBTP). Kit in `sfx/` (12 Soundza sounds reused from the approved cozy-toon pilot kit; 4 are tagged AI-made by Soundza). Story cues in `shots.tsx` `STORY`. Stems `drafts/stem-sfx.wav`, `stem-vo.wav`: SFX −37.4 LUFS vs voice −22.6 (14.8 dB under). Waiting on approval.
- 2026-12-14: sound draft v01 **approved** (user: "Approve sound"). Next: finals.
- 2026-12-14: finals `final/not-in-the-answer-vertical-1080p.mp4` (1080×1920) and `final/not-in-the-answer-horizontal-1080p.mp4` (1920×1080), 82.6 s, −14.0 LUFS / −1.5 dBTP. Horizontal fixed at render (style 0.5.2-draft): text column widened (one line was under the 72 px floor), stage band × 0.84 (two pieces were cut at the bottom). Waiting on approval.
- 2026-12-15: finals **approved** (user: "Approve finals"). Pilot done.
