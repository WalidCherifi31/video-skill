# Video System — Agreed Decisions (2026-12-08)

## Goal
Remotion-based system: pick a **style** + orientation, give a **script + voice-over**, get an MP4 that follows the style consistently.

## Per-video pipeline
1. Inputs: script (always — avoids transcription), voice-over file, optional brand assets (logo, colours, screenshots).
2. Timing: local `whisper-cli` word timestamps, aligned to the script (script = truth for words, Whisper = timing).
3. Ask orientation first: **vertical 1080×1920** (Reels/TikTok) or **horizontal 1920×1080** (YouTube). MP4, 30 fps.
4. Text direction follows script language: Arabic → RTL, English → LTR.
5. If the script has no on-screen text track, the skill writes it → **user approves** before rendering.
6. **Text storyboard → user approves** before rendering.
7. Everything built in code (SVG, icon libraries, Lottie, three.js, user images). Icons8 icons / Ouch illustrations allowed through the Icons8 skills and MCP, stored per video (decided 2026-12-08, R2). **No AI-generated images.** If a style needs an asset the model can't build, the skill asks the user for it.
8. Review: 540p draft MP4 per iteration; 1080p final after approval (Remotion Studio for scrubbing when needed).

## Styles
- Folder `styles/<name>/`: `style.md` (mandatory; version + changelog) + optional `components/`, `assets/`, `references/`.
- Every style supports **vertical and horizontal** (shared identity + per-orientation layout rules).
- Captions: **full, word-synced captions of the whole VO** (decided 2026-12-08, R1), not key phrases. How they look is a per-style rule (pilot style since 0.8.0: arc captions, the spoken word highlighted at the top of the arc).
- Illustrations follow the script: **one illustration per spoken idea**, its action on the word that names it; a silent viewer must get the idea from the pictures and transitions alone (storyboard "muted read" column).
- Pilot style decision (2026-12-08, R2): **one plain ground for the whole video** (off-white or gray), colour only in the illustrations (vivid hues), and **no cuts**: scenes flow by shape morph. Recorded in the style's style.md §3 and §8.
- Colour **roles** (background, surface, primary, accent, text…) each marked **brand-replaceable** or **locked**; brand colours fill only replaceable roles; a contrast guard falls back to the style colour. No brand colours → style palette.
- Missing logo → generate an SVG logo in code, once, saved to the brand kit.
- Sound: the style defines the **rules** (music or not, which events may sound, timing, levels, mastering). The **sounds belong to each video**: picked per scene from the Soundza MCP after storyboard approval, stored in `videos/<slug>/sfx/` with a manifest and licence; never in the style's `assets/`. Master to −14 LUFS / ≤ −1 dBTP.
- Reference videos: dropped into the project; frames extracted with ffmpeg (scene detection + dense sampling) and studied frame by frame; copy motion language, not brand assets.

## Brand kits & projects
- `brands/<app>/` stores logo, colours, generated SVG logo — reused across videos.
- `videos/<date>-<slug>/` holds inputs, timings, storyboard, keyframes, renders; records the style version used.

## Style creation (pilot) process
1. Description and/or reference video.
2. Text storyboard → **5 vertical keyframes** (hero frame = scene fully built, rendered from the real scene code).
3. Draft `style.md` grows with every approved decision.
4. Motion phase: transitions, camera, VO sync; 540p drafts.
5. Style **approved** when: 5 vertical keyframes ✔ · 2 horizontal keyframes ✔ · full motion video ✔ · `style.md` complete ✔ · a **second, different VO** produces an approved video from the style folder alone ✔.
- The "5 keyframes" rule applies only to style creation, not to production videos.
- **2026-12-08, user's choice:** the second test of the pilot uses the **same script and voice-over**, not a different VO. It runs as a clean **rebuild**: a new video folder made from `style.md` and the tools alone (no copying of the pilot's `film.ts`, storyboard or timing), with no edits to the style's components. What `style.md` fails to decide is logged as a gap and fixed in the style. This proves the style folder can reproduce a film; it does not prove the style on a new topic (that check moves to the first real production video).

- **2026-12-08:** second style `kinetic-editorial` started from a user reference video (analysis → `style.md` draft); it follows the same creation process (storyboard → 5 vertical keyframes → horizontal → motion → sound). A reference video is studied for its style only; its script, wording and compositions are never copied.
- **2026-12-08, user's choice:** the second test of `kinetic-editorial` is also a clean **rebuild** from the same dental script and VO (same rules as the pictogram rebuild above). Object source: code-drawn objects **plus Icons8** (user's choice); how Icons8 fits the style is settled before the rebuild starts.

- **2026-12-08, user's choice (after the kinetic rebuild re-run):** a video's **storyboard scene specs** (one block per scene: lines, roles, colours, sizes, boxes, object actions on words) are the contract. They are filled in from the style's rules, approved with the keyframes, and `film.ts` is built from them. A style's layout rules give defaults for a new video; they are not expected to reproduce a film on their own.

- **2026-12-09:** third style `teal-noir` started from a user reference video (analysis → `style.md` 0.1.0-draft); same creation process. Where the reference conflicts with a system rule (full captions, no AI images, no copied branding), the system rule wins and the style finds its own way to meet it.

- **2026-12-09, user's choice:** the second test of `teal-noir` is also a clean **rebuild** from the same clinic script and VO (same rules as the kinetic rebuild: new folder; not copied from the pilot: `film.ts`, `timing/`; no edits to `styles/teal-noir/components/`; inputs: `Script.md`, `vo.mp3`, the approved storyboard table, the brand, `style.md`). Gaps go to a `REBUILD-REPORT.md` and are fixed in the style.

- **2026-12-10:** fourth style `lowpoly-diorama` started from a user reference reel (Instagram; analysis → `style.md` 0.1.0-draft); same creation process. First **3D** style: three.js through `@remotion/three` (allowed by Per-video pipeline #7), objects built from code primitives only.
- **2026-12-10, user's choice:** the reel is a third-party brand's ad, so its pilot is **not** a remake: a new script for one of the user's own brands, in the same story shape.
- **2026-12-10, user's choice:** the second test of `lowpoly-diorama` is also a clean **rebuild** from the same Dental Clinic script and VO (same rules as the teal rebuild: new folder `videos/2026-12-10-clinic-night-message-rebuild/`; not copied from the pilot: `shots.tsx`, `film.ts`, `timing/`, `sfx/index.ts`; sound files, manifest and licence may be copied; no edits to `styles/lowpoly-diorama/components/`; inputs: `Script.md`, `vo.mp3`, the approved storyboard table, the brand, `style.md`). Gaps go to `REBUILD-REPORT.md` and are fixed in the style. The pilot was written in the same session, so the result is an optimistic bound.

- **2026-12-12:** fifth style `story-telling` started from a user reference reel (Instagram; analysis → `style.md` 0.1.0-draft); same creation process. The reel gives the style only: its story, script, hero and the creator's name on the walls are not copied. It uses the 3D packages already in the project.
- **2026-12-12, user's choice:** `story-telling` is **voice first**: each picture shows what the voice says, on its word. The pilot drops my added metaphors (pipes, coins, machine): "Drop them all".
- **2026-12-12, user's choice:** the `story-telling` pilot keeps its recorded script «The empty chair», a question → answer → twist → offer chain; the style's story rule is widened to accept that shape beside the problem → fix chain.
- **2026-12-13, user's choice:** `story-telling` has **no second test**: "don't make a second test, finish the style as it is". It is approved on its pilot alone (every stage approved) and shipped in the plugin. Not proven: that the rules rebuild a film without the pilot's code, and that voice first works on a new script; the first production video is the test, and its gaps go into the style. Unlike `lowpoly-diorama`, the shots are written by hand in `shots.tsx` (no spec tool): the approved storyboard table is the contract, the worked example the model.

- **2026-12-13:** sixth style `cozy-toon` (working name) started from a user reference video (analysis → `style.md` 0.1.0-draft); same creation process. The reference is AI-generated painterly 2D with no voice-over: the style rebuilds the look in code (SVG, #7) and designs its own full word-synced captions (system rules win).
- **2026-12-13, user's choices for `cozy-toon`:** sound = voice-over + SFX, no music; name kept `cozy-toon`; captions = the `story-telling` caption (every spoken word shown, one at a time); the hero is **cast per video** from the script and the voice-over (the drawing stays, the person changes); **look approved** (code-drawn look test).
- **2026-12-13, user's choice:** `cozy-toon` has **no second test** ("Skip, approve style"). It is approved on its pilot «راتب شهر واحد» alone (every stage approved) and shipped in plugin 0.5.0 with the example `clinic-toon`. As with `story-telling`, the shots are written by hand in `shots.tsx` (no spec tool). Not proven: a second script and a different cast with these rules; the first production video is the test.

- **2026-12-14:** seventh style `mint-arch` (working name) started from a user reference reel (Instagram; analysis → `style.md` 0.1.0-draft); same creation process. The reel is a third-party brand's ad: only the style is taken (no script, brand name, logo, end card wording or call to action); the pilot is a new script for one of the user's own brands. Its 3D chair is not copied as an image: built in code, taken from Icons8, or dropped (user's choice).
- **2026-12-14, user's choices for `mint-arch`:** name kept `mint-arch`; sound = voice + soft UI SFX, no music; the hero object in the arch is **3D, built with three.js** from code primitives (second 2D style with a 3D part: needs `--gl=angle`).
- **2026-12-15, user's choice:** `mint-arch` has **no second test** ("Skip, release it"). It is approved on its pilot «ما طلعت بالجواب» alone (every stage approved, both formats) and shipped in plugin 0.6.0 with the example `clinic-arch`. As with `story-telling` and `cozy-toon`, the scenes are written by hand in `shots.tsx` (no spec tool). Not proven: a second script, LTR text, a brand colour swap; the first production video is the test.

## Skill phase (decided 2026-12-08, user)
- **Form:** a Claude Code **plugin** in a **private GitHub repo** that is also its marketplace (install with `/plugin marketplace add` + `/plugin install`).
- **Libraries:** styles and brand kits live in **this project** (the repo). The plugin is built from it.
- **Styles offered:** **approved only** (today `kinetic-editorial`, `teal-noir` since 2026-12-10 (plugin 0.2.0), `lowpoly-diorama` since 2026-12-11 (plugin 0.3.0, the first 3D style: the plugin's engine ships `three`, `@react-three/fiber`, `@remotion/three`; renders need `--gl=angle`), `story-telling` since 2026-12-13 (plugin 0.4.0, 3D, approved without a second test), `cozy-toon` since 2026-12-13 (plugin 0.5.0, 2D SVG cartoon, approved without a second test), and `mint-arch` since 2026-12-15 (plugin 0.6.0, 2D flat + one 3D hero object, `--gl=angle`, approved without a second test)); `pictogram-motion` joins when approved.
- **Scope of version 1:** **make a video** (style + orientation + script + VO → approved MP4). New styles are made by hand following the style schema.
- **Repo contents from videos/:** one approved pilot per style as a worked example (kinetic: dental-booking-kinetic; teal-noir: clinic-cinematic-site, added 2026-12-10, so the style's sound kit ships with it; lowpoly-diorama: clinic-night-message, added 2026-12-11, its `film.ts` loading the scene specs; story-telling: empty-chair, added 2026-12-13, with its hand-written `shots.tsx` and sound kit; cozy-toon: one-month-salary as `clinic-toon`, added 2026-12-13); renders and other test folders left out.
- Plan for approval: `SKILL-PLAN.md` (mandatory style.md sections, workspace, engine contract, workflow).
