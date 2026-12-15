# Rendering (stages 4, 5, 7)

All commands run from the workspace. Every render tool registers the videos first (`tools/register.mjs`). A composition id is `<FilmId>-<format>`; `node tools/new-video.mjs` printed it, and `VIDEO.md` lists it.

**3D styles** (front matter `render_gl: angle`: lowpoly-diorama, story-telling): add `--gl=angle` to every `npx remotion render`, and run stills as `GL=angle node tools/render-keyframes.mjs …`. A 3D frame renders slower (≈ 1–2 s a frame at 1080p).

## Stills (stage 4)
```
L=$(node styles/<style>/tools/scene-frames.mjs videos/<slug>)      # "S01:66 S02:143 …" (one per scene or shot, just before the next)
node tools/render-keyframes.mjs <Composition> videos/<slug>/keyframes $L
python3 tools/contact-sheet.py videos/<slug>/keyframes/contact-sheet.png 6 videos/<slug>/keyframes/S*.png
```
`cozy-toon` (SVG, no `--gl`): `L=$(node styles/cozy-toon/tools/shot-frames.mjs videos/<slug>)` gives each shot's start and end; for a key moment use its word's frame + 8. After any change to shared components, re-render every approved still and diff it against the approved one.

`mint-arch` (3D chair, so `GL=angle`): `L=$(node styles/mint-arch/tools/scene-frames.mjs videos/<slug>)` gives each scene's start and end; for a key moment use its word's frame + 8. Before the horizontal final, render every headline once in horizontal (a line under 72 px stops the render). Sound stems: the variants `sfx` and `vo` with `--codec=wav`.

`story-telling`: `L=$(node styles/story-telling/tools/shot-frames.mjs videos/<slug>)` gives each shot's start and end (`01a:6 01b:89 …`); render them with `GL=angle`, and look at both ends of every shot: the start shows what the first word names, the end what the last action leaves. In zsh, pass the list as `${=L}`.
In zsh, write the list as `${=L}`.

To re-render only some scenes, pass just those `name:frame` pairs.

Before sending, look at every still. Check for:
- text running off the frame or under the object;
- empty halves of the frame;
- the wrong word boxed or struck;
- an object that doesn't read at phone size.

## Draft (stages 5 and 6)
```
npx remotion render src/index.ts <Composition> videos/<slug>/drafts/raw.mp4 --scale=0.5
python3 tools/master.py videos/<slug>/drafts/raw.mp4 videos/<slug>/drafts/<stage>-v01-540p.mp4
```
Then delete `raw.mp4`, which is your own temporary file.

The first render bundles for about 30 s; a 60 s film takes a few minutes. Use `--log=error` to keep the output short.

**Sync check (motion):**
1. Pick 3–5 object actions.
2. Render stills at the action word's onset + 0.1 s and + 0.4 s.
3. Confirm each action is visibly happening then, not before the word.

## Final (stage 7)
```
npx remotion render src/index.ts <Composition> videos/<slug>/final/raw.mp4
python3 tools/master.py videos/<slug>/final/raw.mp4 videos/<slug>/final/<slug>.mp4
```
Master target: −14 LUFS integrated, ≤ −1 dBTP. `master.py` prints in/out loudness; put the result in VIDEO.md.

## Disk
A 1080p render needs about 1–2 GB free while it runs. Check with `df -h .` before rendering. If space is short, tell the user; never delete their files to make room.
