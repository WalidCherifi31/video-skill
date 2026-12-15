---
name: make-video
description: Makes a short promo or explainer video (MP4) in one of the approved Remotion styles of the video-skill library, from a script and a voice-over, with the user's approval at each stage (storyboard, keyframes, motion, sound, final). Use when the user asks for a video, reel, short, TikTok or promo in a named style (e.g. kinetic-editorial, teal-noir, lowpoly-diorama, story-telling, cozy-toon, mint-arch), wants to turn a script + voice-over into a video, or asks which video styles there are.
argument-hint: "[style] [vertical|horizontal]"
---

# make-video

Turns **style + orientation + script + voice-over (+ brand)** into a mastered MP4 that follows the style. Everything is built in code (Remotion). Nothing moves to the next stage without the user's explicit approval.

Paths used below:
- Plugin: `${CLAUDE_PLUGIN_ROOT}`. It holds `engine/`, `styles/`, `brands/`, `examples/`, `STYLE-SCHEMA.md`.
- Scripts: `${CLAUDE_SKILL_DIR}/scripts/`.
- Workspace (`WS`): the folder where videos are made (stage 0). Every command below runs from `WS` unless stated.

Read the detail files when you reach their stage: [storyboard.md](storyboard.md), [sound.md](sound.md), [render.md](render.md).

## Rules that hold at every stage
- **Approval gates.** After each stage, show the result (send the files) and stop. Ask for approval in one short question. A "yes" approves only that stage.
- **The style decides, not you.** Read the style's `style.md` in full before the storyboard. Its rules (layout, type, colour, objects, motion, sound) are not negotiable. When it is silent, choose the simplest option and say so.
- **The storyboard's scene specs are the contract.** The film is generated from them (`tools/specs.mjs`), never typed by hand. Every correction goes into the specs and is regenerated.
- **Exception: `story-telling`, `cozy-toon` and `mint-arch` have no spec tool.** Its approved storyboard table is the contract and the pictures are written by hand in `videos/<slug>/shots.tsx`, modelled on `videos/_example-clinic-story/shots.tsx`, `videos/_example-clinic-toon/shots.tsx` or `videos/_example-clinic-arch/shots.tsx` (style.md §15 "How a video is built"). Every correction goes into the table first, then into `shots.tsx`.
- **No AI-generated images.** Objects come from the style's code library. Icons8 is allowed only where the style allows it (style.md §6). If the style needs an asset that can't be built, ask the user for it.
- **Text = the script.** On-screen words are the script's words, timed to the voice-over. Never rewrite the user's script; if something looks wrong in it, ask.
- **Keep `videos/<slug>/VIDEO.md` current:** tick each stage and add a dated log line for every approval or change.

## Stage 0: workspace (first run, or when the plugin was updated)
1. Find the workspace:
   - Read `${CLAUDE_PLUGIN_DATA}/workspace` (one line, an absolute path).
   - If it is missing, or the current directory holds a `.video-workspace.json`, use that.
   - Otherwise ask the user where videos should live (default `~/Videos/video-workspace`) and write the path to `${CLAUDE_PLUGIN_DATA}/workspace`.
2. Run `bash "${CLAUDE_SKILL_DIR}/scripts/doctor.sh" "<WS>"`. If anything is missing, show the user the exact fix lines from its output and stop until they say it's done. You may not install system tools for them unasked.
3. New workspace: `bash "${CLAUDE_SKILL_DIR}/scripts/setup-workspace.sh" "${CLAUDE_PLUGIN_ROOT}" "<WS>"`.
4. Existing workspace whose `.video-workspace.json` `plugin_version` differs from `${CLAUDE_PLUGIN_ROOT}/.claude-plugin/plugin.json`:
   - Tell the user, and offer to update.
   - The update refreshes the engine and the shipped styles only. Videos already made keep their `VIDEO.md` style version, and a re-render after an update can look different.
   - On their yes: `setup-workspace.sh … --update`.
5. Check the Soundza MCP is connected (tools `search_sounds`, `download_sound`). It is only needed at the sound stage; warn early if it is missing.

## Stage 1: inputs
Ask what is missing, in one round:
- **Style.** Only approved styles are offered: `node tools/check-style.mjs --json` lists them (`approved: true`, no errors). Show name + one line from each style's §1. If the user names a style that isn't approved or doesn't exist, say so.
- **Orientation:** vertical 1080×1920 (Reels/TikTok) or horizontal 1920×1080 (YouTube). It must be in the style's `orientations`.
- **Script:** a file or pasted text. Save pasted text to a file first.
- **Voice-over:** an audio file (mp3/wav/m4a).
- **Brand (optional):**
  - an existing `brands/<name>/` kit; or
  - a logo + colours, which make a new kit. A missing logo means drawing an SVG logo in code once and saving it to the kit (see storyboard.md, "Brand kit").
- **Text direction** follows the script's language (Arabic → rtl, English → ltr). If the style's `text_directions` lacks it, warn that this direction is untested in the style.

Then scaffold:
```
node tools/new-video.mjs --slug <short-name> --style <style> --script <file> --vo <file> --format <vertical|horizontal> --dir <rtl|ltr> --title "<title>" [--brand <kit>]
```
It prints the folder (`videos/<date>-<slug>`) and the composition id. Everything for this video lives in that folder.

## Stage 2: timing
`bash tools/timing.sh videos/<slug> <lang>` (`ar`, `en`, …). It prints every word with its index and onset.
- `story-telling`, `cozy-toon` and `mint-arch` (every word shown as it is heard) also need the fine pass: `python3 styles/story-telling/tools/timing-fine.py videos/<slug> <lang>` (style.md §9), then check the words it reports as starting inside a pause.
- Check the word count against the script.
- Check that the last onset sits near the end of the VO.
- If a word is clearly misplaced, say so; don't hide it.

No approval gate here. Show the word list only if something looks off.

## Stage 3 ✋: storyboard + scene specs
Follow [storyboard.md](storyboard.md):
1. Write `videos/<slug>/storyboard.md`: the scene table and the `## Scene specs` block in the style's §15 grammar, filled from the style's §5b rules.
2. Run the style's spec tool: `node styles/<style>/tools/specs.mjs videos/<slug>`.
3. Fix every error it reports.

`story-telling`: write the table and the world plan (style.md §15), every picture taken from its own line (§5b voice first); no spec block or tool. The shots are written in `shots.tsx` after approval, at the keyframe stage.
`cozy-toon`: write the cast (who the hero is, from the script and the voice), the places (1–2, joined by dissolves) and the table (style.md §15); no spec block or tool. The shots are written in `shots.tsx` after approval, at the keyframe stage.
`mint-arch`: write the cast, the hero object (3D, in the big arch), the chapters (chips) and the table with the headline column in the engine's notation (« / », `**…**`, `(B)`), every spoken word once and in order (style.md §15); no spec block or tool. The scenes are written in `shots.tsx` after approval, at the keyframe stage.

Show the user the table and say how many scenes there are and how long the film runs. Stop for approval.

## Stage 4 ✋: keyframes
Follow [render.md](render.md) "Stills":
1. Render one still per scene and a contact sheet.
2. Look at every still yourself first, and fix these before showing:
   - overflow;
   - collisions;
   - empty zones;
   - a wrong word in a box.
3. Send the contact sheet.
4. Corrections from the user go into the scene specs (regenerate, re-render the changed scenes).

Stop for approval.

## Stage 5 ✋: motion draft
`render.md` "Draft": 540p MP4 with the VO, mastered. Check the sync of 3–5 actions against their words (render.md says how). Send it and stop for approval.

## Stage 6 ✋: sound
Follow [sound.md](sound.md):
1. Pick SFX per role from the Soundza MCP into `videos/<slug>/sfx/`, with a manifest and licence.
2. Run peaks.
3. Write the sound book in film.ts.
4. Do the level check.
5. Render a 540p draft.

Send it and stop for approval.

## Stage 7: final
`render.md` "Final": 1080p render, master to −14 LUFS / ≤ −1 dBTP, and write `videos/<slug>/final/<slug>.mp4`. Then:
- Tick the stages in `VIDEO.md`.
- If Icons8 PNGs were used, state the Icons8 credit the user must add (style.md §6: a link to icons8.com wherever the video is published, unless they have a paid licence).

Send the final file.

## Changing a video later
- Edit the scene specs → regenerate → re-render only what changed.
- Re-approval is needed for any stage whose output changed.
