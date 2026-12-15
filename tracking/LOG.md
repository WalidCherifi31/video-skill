# LOG: what was done, newest first

Each entry: date · what changed · where · outcome / approval.

## 2026-12-15: mint-arch 0.6.0 approved; plugin video-skill 0.6.0
- User: "Skip, release it" (no second-VO test, as for story-telling and cozy-toon; DECISIONS.md).
- Style 0.6.0 approved on its pilot «ما طلعت بالجواب»; `templates/film.ts` + `templates/shots.tsx` (checked by scaffolding a throwaway video and typechecking it), `tools/scene-frames.mjs`; §14 closed, §15 says how a video is built.
- Plugin 0.6.0: ships mint-arch and `examples/clinic-arch`; make-video SKILL, storyboard, sound and render guides cover mint-arch. Committed (8ad7e3d); pushed on the user's go-ahead ("Push it").

## 2026-12-15: mint-arch pilot finals approved
- User: "Approve finals". Style 0.5.3-draft. Pilot «ما طلعت بالجواب» approved end to end. Next: second-VO test or skip (user's call), then templates + plugin.

## 2026-12-14: mint-arch pilot finals
- `videos/2026-12-14-not-in-the-answer/final/`: vertical 1080×1920 + horizontal 1920×1080, 82.6 s, −14.0 LUFS / −1.5 dBTP.
- Horizontal fixed (style 0.5.2-draft): the first render stopped on «"شنو أحسن عيادة أسنان» (69 px in a 780 px column, floor 72) → column lines ≤ 840 px, same centre; stage band × 0.86 → × 0.84 so the 08 chip and 17 week row fit. All 35 headlines checked in horizontal. Waiting on approval. Nothing committed.

## 2026-12-14: mint-arch sound draft v01 approved
- User: "Approve sound". Style 0.5.1-draft. Next: finals (vertical + horizontal 1080p).

## 2026-12-14: mint-arch pilot sound draft v01
- Style 0.5.0-draft: `components/sfx.ts` (sounds placed from what each scene draws; crossfades silent; same role within 0.25 s once); engine plays VO + cues, `mix` stems.
- Pilot kit: 12 Soundza sounds reused from the approved cozy-toon pilot (`from_kit`). 14 story cues (typing, phone whooshes, scans, tap).
- `videos/2026-12-14-not-in-the-answer/drafts/sound-v01-540p.mp4` (−14.0 LUFS / −1.5 dBTP); SFX 14.8 dB under the voice. Waiting on approval. Nothing committed.

## 2026-12-14: mint-arch motion draft v01 approved
- User: "Approve motion". Style 0.4.1-draft. Next: sound draft (soft UI SFX).

## 2026-12-14: mint-arch pilot motion draft v01
- All 19 scenes built (phone chat, AI picks card, flying pages, photo profile + scan, linked five, site scan, AI cards that know DR, booking + two notifications, patients + week row, green chair + «عيادتك» tag). Style 0.4.0-draft (UI kit: Phone, Bubble, Typing, Notice, Confetti).
- `videos/2026-12-14-not-in-the-answer/drafts/motion-v01-540p.mp4` (vertical, voice only, −14.0 LUFS / −1.5 dBTP). Checked 18 cuts + 28 action words; three fixes (empty bubble 03, chip on phone 08, card at edge 14). Waiting on approval. Nothing committed.

## 2026-12-14: mint-arch horizontal H1 / H5 approved
- User: "Approve horizontal". Style 0.3.1-draft. Next: all 19 scenes, motion draft v01.

## 2026-12-14: mint-arch horizontal layout + end card (H1 / H5)
- Style 0.3.0-draft: horizontal = stage band (vertical y 540–1796, × 0.86) left, headline column right; `glow` per scene; `Confetti`; pilot scene 19 end card built.
- Pilot `keyframes/h01/` H1 (02) @175, H5 (19) @2415, `horizontal-sheet.png`, `V19.png`. Approved K1–K5 re-rendered byte-identical. Waiting on approval.

## 2026-12-14: mint-arch pilot keyframes v01 approved
- User: "Approve keyframes". Style 0.2.1-draft. Next: horizontal layout, H = 02 and 19.

## 2026-12-14: mint-arch engine + pilot keyframes v01
- Engine (style 0.2.0-draft): `MintFilm.tsx`, `Headline.tsx` (storyboard notation → stacked headline; word-track and stage-overlap checks throw), `stage.tsx` (ground, glow arch, arches, avatars, marks), `Chair3D.tsx` (three.js dental chair + podium), fonts + palette in the style folder. Typecheck clean; `check-style` passes.
- Pilot `shots.tsx` + `film.ts`; keyframes v01 K1–K5 (`videos/2026-12-14-not-in-the-answer/keyframes/v01/`, `contact-sheet.png`, `compare-reference.png`). Waiting on approval.

## 2026-12-14: mint-arch pilot storyboard v1 approved
- User: "Approve as proposed" (cast as written, chips ①–③, «موقع» end card). Style 0.1.3-draft. Next: engine + keyframes K1–K5.

## 2026-12-14: mint-arch pilot «ما طلعت بالجواب»: timing + storyboard v1
- User gave the pilot script + VO (Kuwaiti female voice, 81.1 s; website offer to clinic owners, AI-search angle). Folder `videos/2026-12-14-not-in-the-answer/` (Script.md, vo.mp3, VIDEO.md).
- Timing: `tools/timing.sh` + fine pass, 134 words, 0.09–80.76 s; checked against the pauses.
- `storyboard.md` v1: 19 scenes, chips ① ليش ما طلعت؟ / ② العيادات الخمس / ③ اللي نسويه, 3D dental chair at the hook (02) and the return (18), «موقع» end card; K1–K5 = 02, 04, 09, 11, 16. Every script word in the headlines (diff). Style 0.1.2-draft. Waiting on approval.

## 2026-12-14: new style `mint-arch` (working name) started from a user reference reel
- User sent an Instagram reel (a third-party loyalty-card ad for barbershops) and asked for a new style. Downloaded with yt-dlp (64.7 s, 1080×1920, 30 fps); study copy `videos/_refs/mint-arch/` (git-ignored).
- Analysed: frames every 0.5 s, 0.1 s strips round five scene changes, every frame round the three hard cuts and one word reveal, colours sampled, text bands measured, VO transcribed (pace only), loudness, spectrogram + high-band check for SFX, headline font compared with Cairo / Alexandria (`videos/_checks/font-cmp/`).
- Findings: near-white ground with a mint glow arch; green-outlined arch frames holding flat avatar busts; stacked headline (1–3 lines, normal + big, key words green) built word by word with a 0.17 s blur-in; numbered chapter chip; UI props (bubbles, week chips, phone notifications, cards, clock card, stamp); quick crossfades; no camera; voice only (no music, no SFX), −14.2 LUFS.
- `styles/mint-arch/style.md` 0.1.0-draft (all sections) + `references/` (sheets only). Open choices for the user: name, sound, the 3D chair, pilot brand + script, horizontal layout. Not committed.
- User settled: name kept `mint-arch`; voice + soft UI SFX, no music; hero object = 3D with three.js (style 0.1.1-draft, DECISIONS.md). Still open: pilot brand + script + VO; horizontal layout (at the horizontal keyframes).

## 2026-12-13: cozy-toon 0.6.0 approved; plugin video-skill 0.5.0
- User: "Skip, approve style" (no second-VO test, as for story-telling; DECISIONS.md).
- Style 0.6.0 approved on its pilot «راتب شهر واحد»; `templates/film.ts` + `templates/shots.tsx` (checked by scaffolding a throwaway video and typechecking it), `tools/shot-frames.mjs`; §14 closed, §15 says how a video is built.
- Plugin 0.5.0: ships cozy-toon and `examples/clinic-toon`; make-video SKILL, storyboard, sound and render guides cover cozy-toon. Committed (15039d5); pushed on the user's go-ahead ("Push it").

## 2026-12-13: cozy-toon pilot: finals approved
- User: "Approve finals". Style → 0.5.2-draft. Next: second-VO test or skip (user's choice). Nothing committed.

## 2026-12-13: cozy-toon pilot: sound approved, finals
- User: "Approve sound".
- Finals rendered: vertical and horizontal 1080p, mastered −14.0 LUFS / −1.5 dBTP. Style → 0.5.1-draft. Waiting on approval. Nothing committed.

## 2026-12-13: cozy-toon pilot: motion approved, sound draft v01
- User: "Approve motion".
- `styles/cozy-toon/components/sfx.ts` (style places pops, cards, ✓, strikes, poofs, dissolves by reading the drawing); video `sfx/` (20 Soundza sounds, 2 new) + `ACTIONS` (taps, typing, ticks, whooshes, zip, shimmer). 119 cues; SFX ≈ 13.5 dB under the voice; master −14 LUFS. Style → 0.5.0-draft. Waiting on approval. Nothing committed.

## 2026-12-13: cozy-toon pilot: horizontal approved, motion draft v01
- User: "Approve horizontal" (H1 / H5).
- The other 13 shots built from the storyboard; elbow fix for close-held poses, pose `us`, `photo` icon redrawn (read as an app logo). Approved keyframes re-rendered and pixel-diffed: unchanged (K2 after restoring the sofa curve). Style → 0.4.0-draft.
- Motion draft v01 rendered (540p, voice only). Waiting on approval. Nothing committed.

## 2026-12-13: cozy-toon pilot: vertical keyframes approved, horizontal H1 / H5
- User: "Approve keyframes" (K1–K5 v02).
- Horizontal = boxed (`BOX` 0.62, as story-telling); clinic and home widened to both sides; shot 19 built. `keyframes/h01/` (H1 = 01, H5 = 19). Style → 0.3.1-draft. Waiting on approval. Nothing committed.

## 2026-12-13: cozy-toon pilot: storyboard approved, keyframes K1–K5
- User: "Approve as proposed" (storyboard v1: cast as written, two places with dissolves, no end card).
- Built: `ToonFilm.tsx` (engine), `Person` + `OUTFITS` + IK poses, `ClinicRoom`, `cards.tsx`, new symbols; pilot `shots.tsx` + `film.ts`. Style → 0.3.0-draft (§8 place change = dissolve, §12, §13).
- Keyframes v01 → 5 fixes → v02 (`videos/2026-12-13-one-month-salary/keyframes/v02/`). Waiting on approval. Nothing committed.

## 2026-12-13: cozy-toon pilot «راتب شهر واحد»: timing + storyboard v1
- User sent the pilot: their script (pasted) + VO (`kuwaiti-2-…mp3`, 87.41 s). Folder `videos/2026-12-13-one-month-salary/` (Script.md, vo.mp3, VIDEO.md).
- Timing: `tools/timing.sh` + `styles/story-telling/tools/timing-fine.py`: 168 words; «٧٥٠» started in a pause → moved to 62.11 s, «دينار» to 63.03 s (measured on the voice). Voice ≈ 239 Hz (female).
- `storyboard.md` v1: 19 shots cut on the clause pauses, cast + places + mood arc, K1–K5 = 01, 04, 09, 12, 15. Style → 0.2.1-draft (§9 fine timing, §14 pilot settled, two places open). Waiting on approval. Nothing committed.

## 2026-12-13: cozy-toon look approved; name, captions, hero settled
- User: "keep it cozy tone", captions "use it as storytelling, so all the captions should be showing", "the character should be adapting to the voiceover and the script", "approve the look".
- Style → **0.2.0-draft**: §4/§5 the story-telling caption (`Caption.tsx`: `captionTrack`, `WordCaption`; sticker removed); §6/§7 hero cast per video, talking only when the VO is the hero; §14 settled 1, 2, 3, 5; §15 storyboard names the cast. DECISIONS.md updated.
- Look test re-rendered with the new captions (`videos/_checks/cozy-toon-spike/look-test-540p.mp4`, `keyframes/captions.png`). Nothing committed.

## 2026-12-13: cozy-toon look test built; sound settled
- User: "for the sound will be sound effect plus the voice over lets build the look test". Sound = **VO + SFX, no music** (style 0.1.1-draft §11, §14).
- Built in code: `styles/cozy-toon/index.tsx`, `components/` (palette, Hero rig with face parts, Room side + front, symbols, Sticker caption, Cairo fonts, LookTest). Look-test video `videos/_checks/cozy-toon-spike/` (`CozySpike-vertical`).
- Two fixing passes against the reference: body proportions and straight-segment joints; bigger eyes, brows and mouth; dark phone back with the glow on the face.
- Output: `look-test-540p.mp4` (5 s, silent), stills + `keyframes/sheet.png`, `keyframes/compare-reference.png`, `keyframes/clip-strip.png`. `check-style` passes. Waiting on approval. Nothing committed.

## 2026-12-13: new style `cozy-toon` 0.1.0-draft from the user's reference video
- User: "please create a new style based on this video attached" (`Video 01.mp4`, 20 s, no voice-over).
- Analysis: frame sheets every 0.5 s / 0.25 s, all frames round the dissolve (9.8 s), run-through (15.4–15.75 s) and cuts (17.08, 18.42 s); palette sampled; head sizes measured; audio = SFX + quiet tonal bed, −15.2 LUFS, silences at the two cuts.
- Wrote `styles/cozy-toon/style.md` 0.1.0-draft (all 15 sections) + `references/` (5 sheets). Study copy `videos/_refs/cozy-toon/` (git-ignored). DECISIONS.md: sixth style started; AI-painted reference rebuilt in code; captions designed since the reference has none.
- Waiting on the user: name, captions, sound, look test. Nothing committed.

## 2026-12-13: story-telling 0.3.0 approved without a second test; plugin video-skill 0.4.0 built
- User: "don't make a second test finish the style as it is". Decision in DECISIONS.md (what stays unproven: a rebuild from the rules, a second script).
- Style `story-telling` **0.3.0 approved**: `templates/film.ts` + `templates/shots.tsx` (`tools/new-video.mjs` now copies every template file), `tools/shot-frames.mjs` (stills per shot), §15 "How a video is built" (no spec tool: the storyboard table is the contract, `shots.tsx` by hand), §14 settled. Template smoke test: scaffold → typecheck → still, then removed.
- Plugin 0.4.0 (`skill/plugin.json`): ships story-telling and the example `clinic-story` (the pilot without its v1 storyboard and review sheets); make-video `SKILL.md`, `storyboard.md`, `sound.md`, `render.md` cover story-telling. Built `plugins/video-skill/` 26.9 MB. Fresh-workspace test (`setup-workspace.sh` → `npm ci` → typecheck → check-style → `GL=angle` stills of `_example-clinic-story`): passed, 2 of 2 stills pixel-identical to this project's. Committed `72e3234` and pushed to `main` (user: "Commit and push").

## 2026-12-13: story-telling pilot: finals approved
- **Finals approved** (user: "Approve finals"), vertical + horizontal 1080p. Pilot film done; second test next. Nothing committed.

## 2026-12-13: story-telling pilot: sound draft approved
- **Sound draft v02 approved** (user: "Approve sound"). 
- Finals rendered at 1080p, vertical + horizontal (`videos/2026-12-12-empty-chair/final/`), −14.0 LUFS / −1.5 dBTP. Horizontal shots without their own framing are now boxed (style 0.2.7-draft, §2). Waiting on approval. Nothing committed.

## 2026-12-13: story-telling pilot: motion draft approved
- **Motion draft v01 approved** (user: "Approve motion"). 
- Sound draft v02 (effects only, no music): `videos/2026-12-12-empty-chair/drafts/sound-v02-540p.mp4`. Style sound rules in `styles/story-telling/components/sfx.ts`; style → 0.2.6-draft. Waiting on approval. Nothing committed.

## 2026-12-12: story-telling pilot: horizontal keyframes approved
- **Horizontal keyframes h02 approved** (user: "Approve horizontal"). 
- Motion draft v01: the other 19 shots drawn, whole film in vertical 540p with the voice, no effects: `videos/2026-12-12-empty-chair/drafts/motion-v01-540p.mp4`. Waiting on approval. Style → 0.2.5-draft; `timing-fine.py` moves a word onto its sound. Nothing committed.

## 2026-12-12: story-telling pilot: vertical keyframes approved, horizontal keyframes h02
- **Vertical keyframes v06 approved** (user: "Approve keyframes"). Horizontal layout added to the engine; shots 01 and 27 rendered (start + end): `videos/2026-12-12-empty-chair/keyframes/h02/contact-sheet.png`. Waiting on approval.
- Fixed on the way: grass showing through the ground floors (vertical frames re-rendered as `keyframes/v07/`). Style → 0.2.4-draft. Nothing committed.

## 2026-12-12: story-telling pilot: storyboard v2 approved, vertical keyframes v06
- **Storyboard v2 approved** (user: "Approve storyboard"). Scenes rebuilt without pipes, coins or machine: people close to the lens, phones, pay envelopes, website, comment box. Style → 0.2.3-draft.
- Keyframes v06: 8 shots (01, 07, 11, 17, 19, 21, 25, 27), start + end each, `videos/2026-12-12-empty-chair/keyframes/v06/review-sheet.png`. Waiting on approval. Nothing committed.

## 2026-12-12: story-telling pilot: storyboard v2, voice first
- User chose **"Drop them all"** (no pipes, coins or machine). All 27 shots rewritten in `videos/2026-12-12-empty-chair/storyboard-v2.md`; every cue and label word checked against its shot's line. 8 keyframes proposed instead of 5. Style → 0.2.2-draft (§5b voice first), DECISIONS.md entry. Nothing rendered or committed. Waiting on approval.

## 2026-12-12: story-telling pilot: keyframes v04 sent back
- User: "the keyframes are not adjusted based on the voice over that i provided to you" (+ "a whole frame's idea"). Checked: all 27 shots' audio, transcribed separately, matches the script lines, so timing stands. The gap is the pictures: metaphors (coins, pipes, machine) lead instead of the thing said.
- Proposal, nothing rendered: `videos/2026-12-12-empty-chair/storyboard-v2.md` + `voice-vs-picture.png`. Waiting on the user's direction (A: keep the sliced street, voice first; B: drop pipes, coins and machine).

## 2026-12-12: story-telling pilot: storyboard approved, vertical keyframes K1–K5
- **Storyboard v1 approved** (user: "Approve as proposed"), with the script's question → answer → twist → offer shape accepted into style rule §5b (DECISIONS.md), caption pairs, Dental Clinic as the brand, the falling sets and the teal machine.
- Built the film engine (`StoryFilm.tsx`) and story props (`props.tsx`, `tex.ts`); style → 0.2.1-draft. Keyframes `videos/2026-12-12-empty-chair/keyframes/v04/` (K1–K5 + `contact-sheet.png`). Look test re-rendered: still looks the same. Waiting on approval. Nothing committed.

## 2026-12-12: story-telling pilot «The empty chair»: timing + storyboard v1
- User sent the pilot's script and Kuwaiti VO (91.45 s): the patient who did not show up talks to the dentist; offer = clinic website + a WhatsApp reminder that answers. Folder `videos/2026-12-12-empty-chair/` (git-ignored like the other videos).
- New style tool `styles/story-telling/tools/timing-fine.py` (Whisper DTW + the VO's pauses); existing timing tools unchanged. Words shown < 0.15 s: 40 → 10 of 163. Not yet checked by ear; word sync is verified with sync strips in the motion phase.
- Storyboard v1: 27 shots, world plan (messages run underground; the sets fall at the twist), K1–K5 = 01, 07, 17, 19, 27. Style → 0.1.1-draft. Waiting on approval.

## 2026-12-12: new style `story-telling` started from an Instagram reel (0.1.0-draft)
- User asked to download a reel, analyse it and create a style named `story-telling`. Downloaded with yt-dlp; study copy in `videos/_refs/story-telling/` (git-ignored): 57.2 s, 576×1024, 30 fps, Arabic VO, −14.2 LUFS.
- Analysis: 16 shots; all 15 cuts land on the connective that opens the clause (لكن / فـ / و), 13 within 0.12 s of Whisper's onset → the problem → fix chain is the style's core (§5b). The cut falls in the pause, ≈ 0.1–0.25 s before the voice. Cuts are a straight cut + white flash (≈ 27 %, 4 frames; 13 of 15), not dissolves. One caption word at a time, 1.11 → 1 in 5 frames. Face = Cairo. No music bed; a whoosh at ≈ −41 dB on flash cuts only. The picture is outlined cartoon 3D seen through a cut in the ground.
- Built: `styles/story-telling/` (`style.md`, `index.tsx`, `components/` World, overlay, fonts, Spike, FontTest, `references/` 12 frame sheets). Look test with our own neutral scene: `videos/_checks/story-telling-spike/look-test-540p.mp4`, stills in `keyframes/`. `check-style` and typecheck pass. The other styles' files were not touched. Nothing committed.
- **Look test approved** (user: "Yes, approve look"). Waiting on the user: the pilot's brand and script.

## 2026-12-11: plugin 0.3.0 installed
- User: "Update them". `claude plugin marketplace update video-skill` → `claude plugin update video-skill@video-skill` (0.2.0 → 0.3.0); `setup-workspace.sh … --update` on `~/Desktop/Skill test` (lowpoly-diorama 0.8.0 + `_example-clinic-lowpoly` added, 3D packages installed, the user's videos untouched). Checked: check-style approved, typecheck clean, example K1 pixel-identical to the approved still. Claude Code needs a restart to load the new skill.

## 2026-12-11: lowpoly-diorama 0.8.0 approved; plugin video-skill 0.3.0 (pushed: commit 2a0d1a6)
- User: "Approve second test". Style `lowpoly-diorama` **0.8.0 approved** (front matter `render_gl: angle`; `tools/scene-frames.mjs` added).
- Pilot `film.ts` now loads its scene specs (`fromSpecs`); the hand-written `shots.tsx` kept as `shots.tsx.bak`. K1–K5, H1, H5 identical to the hand-written film; with `GL=angle` (how v01 was rendered) K1 and K5 are identical to the approved `keyframes/v01`. Check composition `videos/_checks/lowpoly-pilot-specs/` removed (its job done).
- Plugin 0.3.0 (`skill/plugin.json`): `tools/build-plugin.mjs` ships the style (3 approved styles now) and the example `clinic-lowpoly`; skill `render.md` (3D: `--gl=angle`, `GL=angle` stills) and `storyboard.md` (3D shots vs 2D scenes) updated. Built `plugins/video-skill/` 18.6 MB. Fresh-workspace test (`setup-workspace.sh` → `npm ci` → typecheck → check-style → `specs.mjs` on `_example-clinic-lowpoly` → `GL=angle` stills): passed; K1 and K5 identical to the approved `keyframes/v01`. User: "Commit and push" → commit 2a0d1a6 on main, pushed to WalidCherifi31/video-skill.

## 2026-12-11: lowpoly-diorama 0.7.0 + rebuild run 2
- User: "continue where you stop" (after the run 1 report's proposed fixes) = go-ahead for the fixes.
- Style 0.7.0-draft: scene specs as the contract (`tools/specs.mjs`, `components/specs.tsx` `fromSpecs`, §15 JSON grammar), `templates/film.ts` (`tools/new-video.mjs` works), §10 camera presets, §12 anchors, §5b / §7 / §8 / §9 / §11 rules. Pilot table updated to the approved film; pilot spec block written.
- Check A (`videos/_checks/lowpoly-pilot-specs/`): pilot specs → 48/48 frames pixel-identical (every shot, every transition midpoint, 3 horizontal), all keys and 48 cues equal.
- Run 2 from fresh specs: transitions + env 17/17, keys 21 exact + 12 near of 38, cues 42/48, SFX stem −34.5 LUFS, draft `drafts/rebuild-run2-540p.mp4` (−14.1 / −1.5). 7 small rule gaps corrected after the run → style **0.7.1-draft** (no run 3). Waiting on the user.

## 2026-12-10: lowpoly-diorama rebuild run 1 (second test)
- User chose a clean rebuild (DECISIONS.md). Folder `videos/2026-12-10-clinic-night-message-rebuild/`; `tools/new-video.mjs` refused (no `templates/film.ts`).
- Built from the table + `style.md` only (rules R1–R16, S1–S2). Timing, spelling, colours (51/51), shot starts identical; transitions 16/17, env 15/17, camera keys 3 exact + 6 near of 38; cues 34/48 identical; SFX stem −34.8 vs −34.5 LUFS; draft `drafts/rebuild-540p.mp4`.
- `REBUILD-REPORT.md`: 11 gaps (no template, no scene specs, no camera presets / anchors, table drift from the motion phase, calendar direction, chips, sound per action). Fixes proposed; waiting on the user. Result is an optimistic bound (same session wrote the pilot).

## 2026-12-10: lowpoly-diorama finals approved
- User: "Approve finals". Pilot film done (storyboard → keyframes → motion → sound → final). Second test next.

## 2026-12-10: lowpoly-diorama finals 1080p (style 0.6.0-draft)
- Horizontal split screen: notification cards keep their panel (`place` in `LowpolyFilm`, `Card.x`); 24 horizontal stills checked, no new caption clashes; vertical K2 / K5 pixel-identical.
- Finals `videos/2026-12-10-clinic-night-message/final/clinic-night-message-vertical-1080p.mp4` and `-horizontal-1080p.mp4`, mastered −14.1 LUFS / −1.5 dBTP. Waiting on the user.

## 2026-12-10: lowpoly-diorama sound draft v01 approved
- User: "Approve sound". Final 1080p (vertical + horizontal) next.

## 2026-12-10: lowpoly-diorama sound draft v01 (style 0.5.0-draft)
- User chose **SFX only** (no music bed). `styles/lowpoly-diorama/components/sfx.ts`: roles + hit times (transitions from `Shot.in`, card pops, end glow, story actions from `film.cues`), `SFX_LEVEL` 0.25; engine plays cues by peak. Import cycle with the engine fixed (lazy `hitOf`).
- Pilot: `sfx/` with 18 Soundza sounds (new: glass breaking, page flip 2, phone short buzz, clock tick 01; reused from the kinetic / rebuild / teal kits: whooshes, chat blip, bell, pops, click, ding, card snap, shimmer; AI-tagged: chat blip, bell, three whooshes), manifest + licence. 49 cues; levels balanced from the stem (taps / ticks / pages up, chat blip down, gift-box swoosh dropped under the 13→14 dissolve); stem −34.5 LUFS vs VO −22.0; all cues within ± 50 ms of their hit.
- Draft `videos/2026-12-10-clinic-night-message/drafts/sound-v01-540p.mp4` (mastered −14.1 LUFS / −1.5 dBTP). Waiting on the user.

## 2026-12-10: lowpoly-diorama motion draft v01 approved
- User: "Approve motion". Sound draft next (music bed vs SFX only to choose).

## 2026-12-10: lowpoly-diorama motion draft v01 (style 0.4.0-draft)
- Engine: transitions per shot (`fly` 0.3 + 0.4 s, `dissolve` 0.4 s, `split` 0.4 s, `white` 0.15 s), split-screen panels, idle camera drift after the last key, cards that travel and shrink into a phone. New `components/props.tsx` (badge, chat bubble, door tag, clinic website screen, desk calendar, gift box, price sign, shards); clinic sign turns over to «Dental Clinic»; `HandPhone` shows any screen.
- Pilot `shots.tsx`: all 16 shots built, each action on its word, checked against the timing file (tag on «مسكرة», badge on «ينطر», reply on «يرد», tap on «ثبتته», reminder on «تذكير», sits on «على», sign flips on «Clinic», booking on «يحجز», clock spins on «٢٤», calendar lands on «واحد», ٧٥٠ rises on «٧٥٠», ١٥٠٠ shatters on «١٥٠٠», 31 December on «ديسمبر»).
- Checked with frame strips (39 + 18 + 8 + 5 + 4 + 4 stills and a 1 fps strip of the full draft); 13 framing fixes (caption band vs signs / clocks / bubbles / lamp, too-close desk shots, overlapping price signs, walk speed). «Dental» / «Clinic» re-timed from the loudness envelope (aligner had «Dental» 0.23 s early); the other actions sit on words after a pause or a normal gap. Rules added to style.md §8, §10, §13.
- Draft `videos/2026-12-10-clinic-night-message/drafts/motion-v01-540p.mp4` (vertical, VO only, mastered −14.1 LUFS / −1.5 dBTP) + `motion-v01-strip.png`. Waiting on the user.

## 2026-12-10: lowpoly-diorama horizontal keyframes approved
- User: "Approve H1 and H5". All style-creation keyframes done; motion phase next.

## 2026-12-10: lowpoly-diorama horizontal keyframes H1 / H5 (style 0.3.0-draft)
- Horizontal layout in `LowpolyFilm` / `overlay` / `EndCard`: 0.8 × type on the short side, wider caption band, cards by height share, camera fov × 0.85, two-column end card. `ClinicNight-horizontal` registered. H1 (both clinics at night, ours in the centre, the glowing desk) and H5 (end card: text right, phone left) in `keyframes/v01/` + `horizontal-sheet.png`. Vertical K1–K5 re-rendered pixel-identical. Waiting on the user.

## 2026-12-10: lowpoly-diorama vertical keyframes v01 approved
- User: "Approve keyframes" (K1–K5). Next: horizontal H1 / H5.

## 2026-12-10: lowpoly-diorama engine + vertical keyframes v01 (style 0.2.0-draft)
- Built the film engine and kit (`styles/lowpoly-diorama/components/`: fonts, canvas textures, World kit with poses, sets, captions + cards, end card, `LowpolyFilm`). Pilot `shots.tsx` (+ `film.ts` entry): all 16 shots on the word track; 01, 02, 08, 10, 16 in full, the rest placeholders.
- Keyframes `videos/2026-12-10-clinic-night-message/keyframes/v01/`: K1 (night, our clinic «عيادتك», the phone glowing on the empty desk, clock at 11), K2 (Sara on her bed, hand on cheek, message card), K3 (chat close-up: reply, «١٠:٠٠ الصبح», أثبته / وقت ثاني), K4 (morning, Sara in the dental chair, dentist), K5 (white end card, phone glowing). Three framing passes at half scale (K1 too close and dark, K4 blocked by the dentist then the desk monitor, lamp burning the face, dark hand in K3). `contact-sheet.png`.
- `tools/render-keyframes.mjs`: optional `GL` and `SCALE` env (other styles unchanged). Captions restore the shadda the timing tool drops.
- Waiting on the user: approve K1–K5 (then horizontal H1 / H5).

## 2026-12-10: lowpoly-diorama storyboard v1 approved
- User: "Approve as proposed": clinic sign «عيادتك» (unnamed), end card with the «دز مسج» button only (no number / URL), a morning look added to the style, prices in د.ك. Next: film engine + vertical keyframes K1–K5 (01, 02, 08, 10, 16).

## 2026-12-10: lowpoly-diorama pilot: script, VO, timing, storyboard v1
- User: the pilot is for **Dental Clinic** (white-label clinic website + WhatsApp assistant); sent the Kuwaiti Arabic VO (57.05 s) and the story script ("١١ بالليل، تلفون عيادتك نوّر…").
- `videos/2026-12-10-clinic-night-message/` (made by hand, no style template yet): `Script.md`, `vo.mp3`, `VIDEO.md`, `timing/captions.json` (93 words, 0.00–56.55 s; phrase starts match the pauses).
- `storyboard.md` v1: 16 shots in 4 chapters (the lost night · the same night with Dental Clinic · the product · end card), 5 sets (street night/morning with our clinic «عيادتك» next to another clinic, our clinic inside, Sara's home, phone close-up, white end card), Sara and the dentist as fixed characters, caption colours per word. K1–K5 proposed (01, 02, 08, 10, 16). Open: clinic sign wording, end-card contact, a morning look (new to the style), prices in د.ك. Waiting on the user.

## 2026-12-10: new style `lowpoly-diorama` started from an Instagram reel (0.1.0-draft)
- User asked to download a reference reel, analyse it, build a style that adopts it and "generate the same one". Downloaded with yt-dlp; study copy in `videos/_refs/lowpoly-diorama/` (git-ignored, not in the style or the plugin): a third-party brand ad, 44.8 s, 1080×1920, 30 fps, Algerian Arabic VO + continuous music bed, −14.1 LUFS / LRA 3.8.
- Asked: the reel's script, VO and branding are someone else's (DECISIONS.md: reference = style only). **User chose: a new script for one of their own brands** (brand and story still to name).
- Analysis: frames 1 fps, full-size heroes, 2 fps camera path 0–20 s (one continuous shot to 18.8 s), 0.1 s strips at the 8 detected cuts, caption crops at 1-frame steps, colour of every coloured word listed (rule: yellow = default key word, coral = loss / problem, green = gain; 2 exceptions; an opener-colour behaviour), colours sampled (yellow `#F2CC48`, coral `#FA7656`, green `#3CD678`, cream cards, end-card accent `#F05A00`), Whisper for pace (≈ 2.7 words/s).
- 3D engine spike: added `three` 0.187, `@react-three/fiber` 9.8.2, `@remotion/three` 4.0.549 (+ `@types/three`). Low-poly street, two shops, walker, dolly-in renders with `--gl=angle` (`videos/_checks/lowpoly-spike/keyframes/pair.png`). Font comparison in Remotion → Cairo 800.
- `styles/lowpoly-diorama/`: `style.md` 0.1.0-draft (all 15 sections; colour meaning rule; §14 open choices), `index.tsx`, `components/World.tsx`, `Spike.tsx`, `FontTest.tsx`, `references/` (9 frame sheets, no video). `check-style` passes; typecheck clean.
- Regression check: lockfile only adds packages (none changed). teal-noir K1 (frame 99) renders pixel-identical with and without the new style in the registry. (The 2026-12-09 v01 K-stills differ from today's render because of the later motion-phase changes, not the new packages.)

## 2026-12-10: teal-noir missing after the update: fixed
- User: after `/plugin update` (and a remove + reinstall) teal-noir was not there. Cause, two layers: (1) Claude's local clone of the video-skill marketplace was still at 55bd090 (refreshed 2026-12-09 10:30), so update and reinstall both installed 0.1.1 from it; (2) the workspace `~/Desktop/Skill test` keeps its own copy of the styles (0.1.1, kinetic only).
- Fix: `claude plugin marketplace update video-skill` → `claude plugin update video-skill@video-skill` (0.1.1 → 0.2.0); `setup-workspace.sh … --update` on the workspace (plugin 0.2.0, kinetic-editorial 0.8.0 + teal-noir 0.8.0, `_example-clinic-teal` added, videos untouched). Checked: check-style lists teal-noir approved, typecheck clean, teal example S06 pixel-identical to the pilot. Claude Code needs a restart to load the new skill.
- Plugin README (from `tools/build-plugin.mjs`) now gives the two-step update.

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
