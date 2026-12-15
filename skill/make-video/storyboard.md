# Storyboard + scene specs (stage 3)

Read first:
- the style's `style.md`: §1–§9, plus §5b (scene design rules) and §15 (storyboard template and spec grammar);
- the worked example `videos/_example-*/storyboard.md`: the approved pilot, a table plus specs for 23 scenes.

## 1. Cut the voice-over into scenes
- One scene = one idea = one sentence or clause of the script, usually 1.5–4 s.
- A scene starts on the onset of its first word: `first` = that word's index in `timing/captions.json` (stage 2 printed `index:word@onset`).
- The first scene starts at word 0.
- Group scenes into chapters as the style says (kinetic-editorial: hook / problem / offer / price + call to action). The ground changes only between chapters, and that change is a cut (§8).

**story-telling** (3D, voice first): one row per spoken clause, the biggest thing in frame is what that clause says, on its word; labels use only words spoken in that shot; at most one ✓ / ✗ per shot. Table and world plan as in its style.md §15; no JSON spec block (no spec tool). Model: `videos/_example-clinic-story/storyboard-v2.md`.

**cozy-toon** (2D cartoon, SVG): one row per beat; the hero is cast per video from the script and the voice (§6); every face change, action and symbol lands on the word that names it; symbols are generic (no real app logos). Model: `videos/_example-clinic-toon/storyboard.md`.

**mint-arch** (2D flat + one 3D hero object, white ground, green arch frames): one row per scene; the headline column is the engine's input (« / » new line, `**…**` green key words, `(B)` big line), every spoken word once and in order, checked by diff against the script; props pop on the word that names them; brand names stay words, never logos. Model: `videos/_example-clinic-arch/storyboard.md`.

**3D styles (lowpoly-diorama):** the unit is a **shot** in a 3D set, not a scene on a ground. Instead of a hero object and type roles, a shot has a set (street / home), a camera from the style's presets (§10), a cast (people, walk paths), props and cards, each acting on a word. The table columns and the JSON spec grammar are in the style's §15; copy the worked example's block (`videos/_example-clinic-lowpoly/storyboard.md`) as the model. Sections 2–3 below describe the 2D styles; for 3D read them together with §15. Colours are `coral`, `green`, `white` or a hex value (no `tokens.ts`); word references are `"w38"`, `"w38+0.45"`, `"w38.end"`.

## 2. The table
Columns, from §15 of the style:
- #
- Start (s)
- VO
- Ground
- Type (role per word)
- Object · action on the word
- K (keyframe)

For each scene:
- **One key word**, the idea.
- **One hero object** from the style's object library (`styles/<style>/components/objects/`; the `OBJECTS` registry lists the names), with its action on the word that names it.
  - Read the object's file for its action parameters (e.g. `slashAt`, `glowAt`, `tapAt`).
  - Prefer an existing object whose meaning fits over a new one.
  - If no object fits:
    - **Icons8** if the style allows it (kinetic-editorial §6: "Liquid Glass Color", 512 px PNG into `videos/<slug>/icons/` plus `icons/manifest.json`, object `icon`); or
    - **a new code object**. That is a style change, so tell the user it needs their approval as a style change, not a video change.
- A scene with no object puts its key words in the mid line.

## 3. The scene specs (the contract)
- Write the `## Scene specs` section with one fenced block, in the exact grammar of style.md §15.
- Fill every scene with the §5b defaults: sense-group lines, ≤ 3 serif words per line, the heavy key word, sizes (k), colour accents by meaning, numbers in digits, strike timing, the action word and its offset.
- Where a §5b rule leaves a choice, pick one and keep it the same across the film.

Then:
```
node styles/<style>/tools/specs.mjs videos/<slug>
```
It writes `scenes.gen.json` or stops with the line it can't read. Typical errors:
- a word written differently from the caption (drop the final `.` `…` `،`, keep `؟` and `«»`);
- a word skipped in the middle of a line;
- an unknown attribute.

The colour names must exist in the style's `tokens.ts`. `fromSpecs` refuses unknown names at render time.

## 4. Brand kit (when the user gave a brand)
`brands/<name>/Logo.tsx` exports `BRAND = {name, colors}` and a `<Name>Mark` component that draws the mark in a 200×200 box. Use `brands/dental-n/Logo.tsx` as the model.
- **Logo file given:** redraw the mark as SVG paths in code. Keep the source file in the kit.
- **No logo:** design a simple SVG mark from the name, once, and show it to the user.
- **Colours:** only the style's brand-replaceable roles take brand colours (style.md §3). A colour that fails the contrast guard falls back to the style colour.

In film.ts, uncomment the brand import and `brand: {Mark: …}`.

## 5. What to show the user
- The table.
- The scene count.
- The length (`durationSec` from `scenes.gen.json`, i.e. last word end + the style's tail).
- Any choice the rules left open.

Don't paste the spec block unless asked; it is in the file.
