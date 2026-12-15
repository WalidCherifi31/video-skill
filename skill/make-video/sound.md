# Sound (stage 6)

Read the style's §11 first. It decides:
- music or not (kinetic-editorial and teal-noir: **SFX only**);
- the sound **roles** and when each fires;
- a **brief per role** (what it should sound like);
- levels and the master.

The video owns its sound files (DECISIONS.md); the style owns no sounds.

## 1. Start from a sound kit
Each style has a worked example with a full, approved kit in `videos/_example-<name>/sfx/`: Soundza files, `manifest.json` with peaks, `index.ts` with gains, `SOUNDZA-LICENSE.txt`.
- kinetic-editorial: `_example-dental-kinetic` (19 files; `index.ts` exports the gains `S`, the sound book is the `sound` object in its `film.ts`);
- teal-noir: `_example-clinic-teal` (23 files; `index.ts` exports the whole sound book `SOUND`, gains as in style.md §11);
- cozy-toon: `_example-clinic-toon` (20 files; `index.ts` exports `SOUND`; the style places the film's own sounds by reading what each shot draws (pops by icon, cards, ✓, strikes, poofs, dissolves); the story sounds are the `ACTIONS` list in the example's `shots.tsx`, `[role, word, seconds after, gain]`);
- mint-arch: `_example-clinic-arch` (12 files; `index.ts` exports `SOUND`; the style places the film's own sounds by reading what each scene draws (a `Pop` by its `sfx` role, stamps, ✓, ✗, notifications, confetti; crossfades silent); the story sounds are the `STORY` list in the example's `shots.tsx`, `[role, word, seconds after, gain]`);
- story-telling: `_example-clinic-story` (22 files; `index.ts` exports `SOUND`, typed `SoundBook`; the film's own sounds (flash, label, ✓ / ✗, ? !) are in its `GRAMMAR` block and are placed by the style; the story sounds are the `ACTIONS` list in the example's `shots.tsx`, `[role, word, seconds after]`).

**Default:**
1. Copy the example's `sfx/` folder of your style to `videos/<slug>/sfx/`.
2. Fix the import path in `index.ts`: `../../../styles/…` stays the same depth.
3. Wire the sound book: kinetic-editorial, copy the `sound` object from the example's `film.ts`; teal-noir, `import {SOUND} from './sfx'` and set `const sound = SOUND` (the template has both lines); story-telling, cozy-toon and mint-arch, `import {SOUND} from './sfx'` and `sound: SOUND` in `film` (both lines are in the template), then fill `ACTIONS` (mint-arch: `STORY`) in `shots.tsx`, one entry where each picture acts. Its sound stems are the variants `sfx` and `vo`.

Then replace only the sounds whose role doesn't fit this video, or that the user wants changed. Tell the user you started from the approved kit.

## 2. Picking a new sound (Soundza MCP)
1. `search_sounds` with the role's brief from style.md §11. Prefer `ai_generated: false`; keep it short.
2. `download_sound` gives a URL that **expires in about 15 minutes**. Download it right away with `curl -L -o videos/<slug>/sfx/soundza-<name>.wav "<url>"`.
3. Add it to `sfx/manifest.json`: `soundza_id`, `title`, `page`, `ai_generated`. `tools/sfx_peaks.py` fills `duration` and `peak`.
4. Keep `SOUNDZA-LICENSE.txt` in the folder: free for commercial use, no attribution required, no redistributing the files on their own.

Then:
```
python3 tools/sfx_peaks.py videos/<slug>/sfx
```
Every file gets its `peak`: the sound starts at hit − peak, so its loudest moment lands on the hit.

## 3. Wire it
In `sfx/index.ts`:
```ts
const sfx = (src, file, gain, maxDur?) => ({src, peak: M[file].peak, gain, maxDur});
export const S = {zoom: sfx(zoomWav, 'soundza-….wav', 0.36), …};
```
`maxDur` cuts a long file, with a 4-frame fade.

In `film.ts`:
- import `{S}` from `./sfx`;
- set the sound book, typed by the style (kinetic-editorial `KSoundBook`, teal-noir `TSoundBook`): `{'cut.zoom': S.zoom, 'cut.push': [S.swishA, S.swishB], …}`. A list rotates. Role names are in the style's §11.
- A role with no sound stays silent.

Add a sound-only check composition to the default export (the teal-noir template already has it, named `sfx`; then the composition is `<FilmId>-sfx`):
```ts
export default defineVideo({style: '…', film, formats: ['vertical'], variants: {sfxcheck: {film: {...film, voiceOver: undefined}, format: 'vertical'}}});
```

## 4. Level check
1. Render the SFX alone: `npx remotion render src/index.ts <FilmId>-sfxcheck /tmp/…/sfx.wav --codec=wav`. Use your scratch folder.
2. Mix it with the VO and measure, using ffmpeg `amix=normalize=0` and `ebur128`.
3. **The VO + SFX mix should match the target in the style's §11 "Levels"** (kinetic-editorial 0.8.0+: ≈ +0.1 LU over the VO alone, because the style applies `SFX_LEVEL` = SFX −65 %; teal-noir: < 0.1 LU over the VO alone, the SFX stem ≈ 14 dB under the VO, `SFX_LEVEL` 0.25). The render already includes the style level: tune only the balance between roles, never raise the gains to undo the style level.
4. Rules from the pilot:
   - thumps low (≈ 0.15);
   - a ring under speech ≈ 0.4;
   - ticks, keys and shimmer can sit higher.
5. Listen for the cues that matter: the role of every object action must be audible on its word.

## 5. Draft
Render and master the 540p draft (render.md), send it, and stop for approval. In `VIDEO.md`, log:
- the kit used;
- the sounds replaced;
- the level result.
