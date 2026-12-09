---
name: kinetic-editorial
version: 0.8.0
status: approved (2026-12-08): keyframes, motion, sound and the second test (rebuild) approved by the user; the final style.md schema is set in the Skill phase
orientations: [vertical, horizontal]
text_directions: [rtl]           # rendered and approved in RTL (Arabic); LTR rendered on an engine check (videos/_checks/kinetic-ltr, 0.7.2), waiting on the user's approval
source_reference: user's reference clip (17.9 s, 720×1280, English VO); frame sheets in references/
---

# Kinetic Editorial

> Draft written from the analysis of the user's reference video (2026-12-08). The video itself is not stored here; `references/` holds frame sheets for study only. We adopt the **style** (its grammar: ground, type mix, object treatment, motion, transitions), never the reference's script, wording or exact compositions.
> Sections marked **TBD** are decided during the pilot (keyframes → motion → sound), as for every style (DECISIONS.md, style creation process).

## Changelog
- 0.8.0 (2026-12-09): **SFX level −65 %** (user). Every SFX cue's amplitude is multiplied by `SFX_LEVEL = 0.35` (≈ −9.1 dB) in `components/sfx.ts` (`planKCues`), on top of the video's own gains; §11 Levels updated. Pilot measured: SFX alone −35.2 LUFS, VO + SFX now +0.1 LU over the VO alone (was +0.6 LU).
- 0.7.2 (2026-12-09): **direction fix** (code bug, rule unchanged). Head and foot blocks now start at the reading-side margin: in RTL a block was right-aligned inside itself but sat at the left of its column (vertical x 80 instead of ending at x 1000; horizontal ended at x 1650 instead of 1800). The strike bar grows from the reading start (right in RTL). Four-point stars mirror with the layout (RTL: light star top right, dark star bottom left, spin reversed). §2 states the anchoring rule; push direction comment corrected (no motion change). Every Arabic scene with a head or foot moves; LTR checked on `videos/_checks/kinetic-ltr` (vertical + horizontal).
- 0.7.1 (2026-12-08): front matter brought to STYLE-SCHEMA.md (`orientations`, `text_directions`); engine entry `index.tsx` (src/contract.ts) listed in §12; `tools/specs.mjs` + `components/specs.ts` turn the storyboard's scene specs into the film's scenes (checked: the pilot comes back with 0 differences); `tools/scene-frames.mjs` picks one still per scene. No rule changes.
- 0.7.0 (2026-12-08): **second test approved** by the user (rebuild + re-run with 0.6.1). All style-creation checks passed (DECISIONS.md rule 5, with the user's same-VO rebuild in place of a second VO). Style ready for the Skill phase.
- 0.6.1-draft (2026-12-08): **one-group rule fixed** (user, after the re-run): with an object, a one-group phrase is split around it, never put all in the head (it left the bottom third empty and shrank long lines, rebuild S18, S21–S23). **The storyboard's scene specs are the contract** for a video (§15); §5b only fills in a new spec.
- 0.6.0-draft (2026-12-08): **rebuild gaps written in** (REBUILD-REPORT.md in the rebuild folder): §5b scene type design (sense-group layout, sizes, colour accents, roles, numbers, strike), auto-fit in `Kinetic.tsx` (a line never overflows its column), §6 action word and offsets, §9 tail, §11 sound brief per role, §15 storyboard template.
- 0.5.0-draft (2026-12-08): **object source settled** (user): code-drawn objects stay the default; **Icons8 "Liquid Glass Color"** only for a subject the code library lacks (`objects/icon.tsx`, object name `icon`). Engine check `videos/_checks/kinetic-icon/`.
- 0.4.0-draft (2026-12-08): **sound phase**. Motion v01 approved. User chose **SFX only, no music bed**. Sound rules built in `components/sfx.ts` (roles for scene changes, entrances, object actions, type effects); the film's `sound` book maps roles to the video's Soundza files. Sound draft v02 mastered and **approved**.
- 0.3.0-draft (2026-12-08): **motion phase**. All 23 pilot scenes designed; 18 more code-drawn objects (`objects/more.tsx`), each with a word-synced action; transitions built (zoom-through, cut, push, swipe) with the rule "a ground change is always a cut, otherwise push / swipe alternate"; idle drift on objects. Motion draft v01 rendered (`videos/2026-12-08-dental-booking-kinetic/drafts/motion-v01-540p.mp4`, VO only); push / swipe lead raised to 0.22 s so the next phrase starts on empty ground; action sync checked at 10 actions.
- 0.2.1-draft (2026-12-08): **vertical keyframes v01 approved** (K1–K5). Horizontal layout added and rendered (H1, H5): text column on the reading side, object / big line on the stage side; ground decorations scale with the short side.
- 0.2.0-draft (2026-12-08): pilot on the **dental Arabic VO** (user's choice). Arabic type roles set: title Alexandria 900, heavy **Lalezar**, narration **Amiri Bold Italic** (an italic Naskh, the Arabic answer to the italic serif), wide Unbounded 800 (digits, Latin) with Alexandria for Arabic, glyph swap via Aref Ruqaa + Amiri upright. Engine built: `Ground.tsx`, `Kinetic.tsx` (word entrances, selection box, strike, count-up, title box), `objects/` (sphere, four-point star, calendar, bell, phone), `KineticFilm.tsx`. Objects drawn in code for now. Keyframes v01 K1–K5 rendered.
- 0.1.0-draft (2026-12-08): created from the reference analysis. Identity, ground and grid, palette, type system, object treatment, word-by-word kinetic type, transitions and sound measured from the reference. Open choices listed in §14.

## 1. Identity
- **Kinetic typography first.** The VO is built on screen **word by word**, each word entering on its spoken onset, in a **mix of typefaces inside one phrase** (heavy grotesque + italic serif + wide display). Text is the main actor; objects illustrate the key noun.
- **One hero object per idea**, centred, with soft shadow: photo-real cut-outs (a brain), glossy pseudo-3D shapes (sphere, puzzle piece, four-point star, target + dart), clean gradient infographics (bar chart with a trend line).
- **Light editorial ground**: white or light gray paper with a fine square grid, big soft gray arcs sweeping behind, and glowing details (a number with an orange glow).
- Design-tool accents: dotted circles around objects, **dotted selection boxes with corner handles** around words (as if selected in Figma).
- Fast and clean: no camera shake, no 3D camera moves. Motion comes from word entrances, focus-blur reveals, object pops and a few strong scene transitions.

## 2. Formats
| | Vertical 1080×1920 | Horizontal 1920×1080 |
|---|---|---|
| Layout | head lines from y 250, hero object 620 px at y 760, foot lines from y 1460 (y 1320 under a big mid line); the hook box centred at y 620 | text column on the reading side (right in RTL), 760 px wide, 120 px margin: head from y 250, foot from y 700; stage on the other side centred at x 540 (RTL): object 570 px, big mid line from y 390; the hook box centred at y 300 |
| Type scale | 1 | 0.8 × the vertical sizes |
| Margins | 80 px sides | 120 px on the column side |
- Frame rate: reference is 29.97 fps; the system renders **30 fps**.
- Text alignment: left-aligned blocks for LTR (reference); RTL mirrors to right-aligned. Short title moments can be centred (the hook box).
- **Anchoring (since 0.7.2)**: every head / foot block starts at the reading-side margin and lines run towards the far side: RTL, the first word of each line touches the right margin (x 1000 vertical, x 1800 horizontal); LTR, the left margin (x 80 / x 120). Words fill a line in reading order (right → left in Arabic). Everything with a side mirrors with the direction: the text column and the object stage (horizontal), the sphere on the title box (far top corner), the four-point stars (light one at the top of the reading side, dark one at the bottom of the far side), the strike bar (grows from the reading start) and the push (the old scene leaves towards the reading side). Centred blocks (title box, big mid line, `align center`) and digits (`show`, count-up: always LTR inside the line) do not change.
- Ground decorations (grid step, arcs, lime corner arcs) scale with the frame's **short side**, so they look the same in both formats.

## 3. Colour
- **Ground** (one per scene, a cut can switch it): paper white `#FFFFFF` (the opening) and light gray `#DBDBDB` (the body). Not a colour field: colour lives in type accents and objects.
- **Grid**: fine square grid in a slightly darker gray, ~1 px lines, **65 px step at 1080 w** (reference: 43.6 px at 720 w), low contrast (≈ 4–6 % darker than the ground). On white it fades out towards the edges (vignette).
- **Background arcs**: very wide soft gray strokes (≈ 6 % darker than the ground, 60–90 px thick) sweeping as quarter circles across the frame; they move slowly or rotate in with a scene.
- **Accents** (measured, ≈):

| Role | Colour | Where |
|---|---|---|
| ink | `#000000` / `#141414` | heavy grotesque, italic serif |
| indigo | `#240D9E` | title box fill, first key word ("research") |
| lime | `#D5FE7A` (glossy, lit `#CAF378`) | sphere, corner arcs on the white opening |
| amber glow | `#F2A33A` text + soft orange glow | big numbers |
| violet | `#8419C8` → magenta-lilac `#C46BE0` | puzzle piece, four-point stars (gradient, soft shadow) |
| chart set | teal `#4FB3B8`, purple `#7B61D6`, pink `#E0679A`, orange `#F2A33A` → red-orange `#E4502F` | gradient bars |
| steel blue | `#2F5B7A` | wide display key word ("SKILLS") |
| red / white | target rings, deep red `#A3262E` | target |
- Gradients are allowed on **objects** (vertical two-stop, light top → saturated bottom) and as a glow behind numbers; never on the ground.

## 4. Typography: a mix inside one phrase
| Role | Look (reference) | Candidate open font (Latin) | Use |
|---|---|---|---|
| **Title / hook** | bold geometric grotesque, tight, white on an indigo rounded box | Inter Tight 800–900 | the opening question, short labels |
| **Key word, heavy** | black **extra-condensed** grotesque, very large, two lines | Anton | the one phrase that carries the idea ("Problem Solving") |
| **Narration** | **italic serif**, high contrast, medium size | Instrument Serif Italic | most of the spoken words ("When you learn", "decisions every single day") |
| **Key word, wide** | bold wide geometric sans, coloured | Unbounded / Archivo Expanded 700 | numbers (`35,000`) and one-word punchlines ("SKILLS") |
| **Glitch swap** | one word flickers through 2–3 fonts (script, serif) for 2–3 frames before it settles | any two of the above + a script face | one accent per scene at most ("that") |
- Line height tight (≈ 0.95–1.05), the second line tucked under the first; words of one phrase may mix two families and two sizes.
- **Arabic** (since 0.2.0, files in `assets/fonts/`): title **Alexandria 900** · heavy **Lalezar** (the extra-condensed black role) · narration **Amiri Bold Italic** · wide **Unbounded 800** for digits and Latin, Alexandria for Arabic in that role · glyph swap through **Aref Ruqaa** and Amiri upright.
- Vertical sizes: title 118 px, heavy 230 px, narration 108 px, wide 150 px (× per-word factor).

## 5. Captions = the type layer
- Every spoken word appears **on its onset** (word timings from `tools/align.py` → `refine_onsets.py` → `captions.py`, as in the system). There is no separate caption band: the kinetic text **is** the caption.
- A phrase builds up in place (2–5 words), stays while the object acts, and leaves with the scene.
- Word entrance (choose per role):
  - **focus pull**: from heavy blur (≈ 24 px) and 30–60 % opacity to sharp in 0.25–0.35 s (heavy and serif words);
  - **rise**: 20–40 px up + fade, 0.2 s (small serif words);
  - **wipe from a bar**: the title box grows from a flat bar, then the text rises inside it (the hook).
- Numbers **count up** in the wide display face with an orange glow, landing on the spoken number.
- Emphasis: colour (indigo, steel blue), weight jump (serif → heavy), dotted selection box with handles drawn around a word as it is said.

## 5b. Scene type design (rules since 0.6.0; written from the approved pilot)
The storyboard (§15) records every decision below per scene. These rules are the **defaults** used to fill it in for a new video.
- **Lines follow sense groups.** Cut the phrase where its meaning splits (a clause, a comma, verb | complement). The first group goes in the **head**, the rest in the **foot**, and the object sits between them. A phrase that is **one group** is still split around the object, so text sits above and below it: the words before the first heavy word go in the head, the heavy word and the rest in the foot (حتى / **بنص الليل**؛ وأرسل لك / **التفاصيل**). If the phrase opens with its heavy word, that word stays in the head and the rest goes in the foot (**شاركه** / مع أي أحد عنده عيادة). Never put a whole phrase in the head with an empty foot. A scene with no object puts its key words in the **mid** line (§2).
- Inside a group: **≤ 3 serif words per line**, in reading order. A heavy word **opens its own line**, unless the line before it holds a single word; then it joins that line (موقع **حجوزات**، جدولك **يتعبى**، وما **يجي**).
- **Roles.** Each scene has one **key word** (the idea) in the heavy face, sometimes a second meaning word (heavy, smaller). Numbers, money and brand or channel names take the wide face. A word that is "selected" by the VO (a name, a keyword to type) gets a selection box. At most one glyph swap per scene.
- **Sizes** (factor `k` on the role size, §4):
  | Case | k |
  |---|---|
  | the key word, alone on its line | 1.0 (1.1–1.2 for a one-word payoff at the end of a scene: «والحل؟»، «ويجي») |
  | a second heavy word, or a heavy word sharing its line | 0.6–0.8 |
  | a wide word on a line with a heavy word | 0.5–0.55 |
  | the counted number | 1.5; the word under it (currency) heavy 0.6; the old price wide 0.55 |
  | a boxed serif word | 1.0–1.15 |
- **Auto-fit:** `Phrase` measures each line; if it is wider than its column, the other tokens shrink first (down to half), then the whole line. Sizes above are what to design; the fit is only a safety net.
- **Colour accents** (one accent colour per scene besides ink):
  | Meaning | Colour |
  |---|---|
  | the idea, by default | indigo |
  | a loss, a "no", a no-show (مو، وما **يجي**، **يتصل** struck) | red-orange |
  | done by itself, self-service (بروحه) | green |
  | an open / empty slot (الفاضية) | violet |
  | money | amber (wide, with glow) |
  | a channel or brand name (الواتساب) | steel blue |
  Leave the key word ink when the scene's accent already sits on another word or on a strong-coloured object.
- **Numbers spoken in words** are shown in digits on the **first** number word (`show` or `count`); the following number words are not placed. A count-up ends on the onset of the word after the number.
- **Strike:** a struck word or number is struck **0.3 s after its onset**, or 0.1 s after the onset of the word that cancels it («1500» 0.1 s into «وخمسمية»).

## 6. Objects (visual vocabulary)
- One hero object per idea, about 35–45 % of the frame width, with a **soft drop shadow** (down-right, blurred, ≈ 20 % black).
- Three kinds:
  1. **photo-real cut-outs** (brain): clean edges, natural colour, with a dotted circle drawn around them;
  2. **glossy pseudo-3D shapes** (sphere, puzzle piece, four-point star, target + dart): flat colour with a light-to-dark gradient and a soft highlight;
  3. **gradient infographics** (bar chart + trend line with an arrow).
- **Source (decided 2026-12-08):**
  1. **Code-drawn objects first** (`objects/index.tsx`, `objects/more.tsx`): they use the palette and act on their word. If a subject is close to one in the library, reuse it.
  2. **Icons8 only for a missing subject**, from **one set: Liquid Glass Color** (`liquid-glass-color`; never mix sets). Search with the Icons8 MCP (`search_icons`, platform `liquid-glass-color`), fetch the free **512 px PNG** (`get_icon_png_url`, size 512; the account has no SVG access), save it in the video's `icons/` folder as `icons8-<name>-<id>.png`, and list it in `icons/manifest.json` (Icons8 id, name, page). Scene: `object: {name: 'icon', src, at: {glowAt?, slashAt?}}`.
  3. An icon gets the code objects' treatment: 600 box (art at 86 %, never upscaled past ≈ 1.05×), the same soft drop shadow, pop entrance, idle drift, optional dotted circle; its action is a code overlay on the word (lime glow pulse or red-orange slash).
  4. Icons8 colours are fixed (PNG); keep an icon to one per scene and never next to a code object of the same subject.
  5. **Licence** (icons8.com/license, read 2026-12-08): free use means "you set a link to icons8.com wherever you use them"; on social media tag @icons8 (Instagram: @icons8, #icons8 or a link sticker); a paid licence removes the link. A video that uses an Icons8 object must carry that credit where it is published; note it in the video's `icons/manifest.json`.
- No AI images (system rule).
- Decorations: four-point stars in a frame corner (half off-frame, rotating in), lime quarter arcs in corners on the white opening, dotted circles, dotted selection boxes.

## 7. Motion
- Object entrances: **pop** (scale 0 → 1.08 → 1 with ease-out back, 0.3 s), **morph-grow** (a blob grows into the puzzle shape), **draw** (bars rise one by one with the trend line drawing over them), **fly-in** (the dart flies in and lands in the target on the word).
- A light **idle drift** on objects and stars (slow rotation / float) so no frame is fully static. Built: objects float ±8 px (sin 1.7 t) and rock ±1.2° (sin 1.1 t); stars turn 5–6°/s; ground arcs turn 2.2°/s.
- Easing: fast-out (expo / back) for entrances; nothing linear except count-ups.
- Every action lands on the word that names it (system rule). **Which word** (since 0.6.0): the word the storyboard names; if none, the scene's key word or first boxed word. An action never fires before **0.15–0.2 s** into its scene (the object is still popping in); a send / pop that starts on the scene's first word waits 0.15 s.

## 8. Transitions (measured in the reference)
| Moment | Transition | Duration |
|---|---|---|
| hook → first phrase | **zoom-through**: the title box scales up past the camera (to ~3×) while the next phrase is already behind it | ≈ 0.3 s |
| white opening → gray body | **hard cut** that also switches the ground colour | 1 frame |
| scene → scene (same ground) | **push left**: the whole scene slides out left as the next starts (blurred) | ≈ 0.2 s |
| scene → scene | **swipe up**: the old scene slides up and out, the next phrase starts on the empty ground | ≈ 0.25 s |
| scene → scene | **clean clear**: everything disappears, the next phrase's first word focuses in | 1–2 frames |
- Scenes change on the first word of the next phrase. Mix the kinds; never the same kind three times in a row.
- **Rule (0.3.0)**: a change of ground is always a **hard cut** (chapter break). Inside a chapter, **push** and **swipe** alternate unless the scene sets its own (`transition: 'zoom'` for the hook → first phrase).
- Built windows (`KT` in `KineticFilm.tsx`): the old scene starts moving `lead` before the change and is gone after `dur`. zoom 0.08 / 0.34 s (scale to 3.6×, fade, light blur); push 0.22 / 0.30 s (slides to the side, blur up to 14 px); swipe 0.22 / 0.32 s (slides up, blur). Only the old scene moves; the new one builds by its own entrances on **empty ground** (the long lead uses the pause before the next phrase: 0.29–0.75 s in the pilot). Push direction: towards the right for RTL films, left for LTR.

## 9. Timing & sync
- Word onsets from the system timing tools; words enter **on** their onsets. Scene changes on the first word of the next phrase.
- Pace of the reference: ~2.6 words/s, a new scene every 2–4 s.
- **Tail:** the film ends 1.2 s after the last word's end (rounded to 0.1 s).

## 10. Camera
- Locked frame. The only "camera" moves are the zoom-through transition and the slow drift of background arcs.

## 11. Sound
- Reference: VO + a continuous music bed + short whooshes and pops (−13.2 LUFS). **This style: SFX only, no music** (user's choice, 2026-12-08). SFX sit under the VO.
- **The style owns the rules, the video owns the sounds** (DECISIONS.md). `components/sfx.ts` decides when a sound may happen and under which role; each video keeps its Soundza files in `videos/<slug>/sfx/` (wav, `SOUNDZA-LICENSE.txt`, `manifest.json` with measured `peak`, `index.ts` with gains) and fills `film.sound` (role → sound, or a list that rotates).
- **Roles and timing** (hit time; a file starts at hit − peak):
  | Role | When |
  |---|---|
  | `cut.zoom` | T + 0.08 (the zoom accelerates, its whoosh peaks late) |
  | `cut.push`, `cut.swipe` | middle of the old scene's move: T − lead + dur / 2 (≈ T − 0.07) |
  | `cut.chapter` | on the hard cut that switches the ground (T) |
  | `title.in` | title box grows (T + 0.05) |
  | `obj.in` | hero object pops (scene start + 0.25) |
  | object actions | `ACTIONS` in `sfx.ts`: slash, book, x, bell, bubble, grow, reveal, tap, ring, fly, hit, glow, key, check, pop, from the scene's `object.at` |
  | `strike` | strike bar (strikeAt + 0.05) |
  | `count.tick` / `count.land` | 12 ticks following the count-up's cubic ease (denser at the start), then the landing |
  | `select` | a selection box draws (word end + 0.05) |
- **Sound brief per role** (what to search Soundza for, so a new video's picks match):
  | Role | Brief |
  |---|---|
  | `cut.zoom` | bright fast swish, ≈ 1 s, rising |
  | `cut.push` / `cut.swipe` | short airy swish ≤ 0.3 s; two variants that alternate |
  | `cut.chapter` | soft low thud, dry |
  | `title.in`, `x` | bright short UI thump |
  | `obj.in`, `pop` | light cartoon pop; two variants that rotate |
  | `slash`, `strike` | marker scribble, cut to 0.4 s |
  | `book`, `select` | soft UI click |
  | `bell`, `bubble`, `ring`, `tap`, `key`, `hit` | the real thing, short and clean (soft bell, chat ping, rotary ring, bubble tap, keystroke, wood hit) |
  | `grow`, `fly` | soft swoosh |
  | `glow`, `reveal` | glassy shimmer, cut to 1.2 s |
  | `count.tick` / `count.land`, `check` | tiny UI tick / metal ding |
  A video on the same topic may reuse another video's sounds and book.
- **Style SFX level (since 0.8.0, user 2026-12-09): SFX −65 %.** `SFX_LEVEL = 0.35` in `sfx.ts` multiplies every cue's amplitude (≈ −9.1 dB) on top of the video's gains. It is a style rule: never raise the video's gains to win it back.
- **Levels:** VO at 1.0; gains in the video's `sfx/index.ts` set the balance between sounds, before the style level (pilot: 0.15–0.72; thumps kept low or they jump out; a ring under speech ≈ 0.4). Check with the SFX-only composition (`<id>-sfxcheck`, render `--codec=wav`, already at the style level): the VO + SFX mix should be ≈ +0.1 LU over the VO alone (pilot at 0.8.0: VO −22.2, mix −22.1, SFX alone −35.2 LUFS; before 0.8.0 it was +0.6 LU). Then list the planned cues (`planKCues`) and match each to an onset in the SFX-only render (pilot: 86 cues, all audible at their hit).
- **Master:** `python3 tools/master.py` → −14 LUFS, ≤ −1 dBTP, measured on the final MP4.

## 12. Components
| File | What it holds |
|---|---|
| `index.tsx` | engine entry: `defineStyle({name, fps 30, formats, Component})` (src/contract.ts); a video plugs in with `export default defineVideo({style: 'kinetic-editorial', film})` |
| `components/specs.ts` | `fromSpecs(scenes.gen.json, icons)`: colour names → tokens, icon file → its imported src |
| `tools/specs.mjs` | storyboard `## Scene specs` + `timing/captions.json` → `scenes.gen.json` (the film is built from the specs, never retyped) |
| `tools/scene-frames.mjs` | one still per scene (0.25 s before the next scene) for `tools/render-keyframes.mjs` |
| `tokens.ts` | grounds, measured colours, type roles (`FACE`) and sizes |
| `fonts.ts` | bundled fonts, `useKineticFonts` |
| `Ground.tsx` | white / gray paper, 65 px grid (faded on white), drifting wide arcs, lime corner arcs on white |
| `Kinetic.tsx` | `fitLine` (auto-fit to the column), `KWord` (focus-pull / rise entrance on the onset, glyph swap, selection box, strike, count-up with glow), `Phrase` (designed lines, mixed faces), `TitleBox` (indigo box grows from a bar) |
| `objects/index.tsx` | glossy objects in a 600 box with drop shadow: Sphere, Star4, CalendarNoShow, Bell, PhoneReminder, and the `OBJECTS` registry (name → component) used by scenes |
| `objects/icon.tsx` | `IconObject`: an Icons8 PNG with the style's shadow, plus glow / slash overlays on the word |
| `objects/more.tsx` | megaphone (slash), chair (empty / filled), stars, bar chart (grow / full), patients, browser + logo, browser slots (glow / a new booking flies in), calendar gaps, phone tap, desk phone (slash), target + dart, moon, comment, paper plane → phone, share to clinic tiles. Action times come from the scene (`at`, seconds since scene start, taken from word onsets) |
| `sfx.ts` | sound rules: roles, hit times (`cutEvents`, `ACTIONS`, count ticks), `planKCues` |
| `KineticFilm.tsx` | scenes on the VO timeline: head lines · hero object (dotted circle optional) or mid line · foot lines; stars; title box + sphere; transitions (`planKTransitions`, `KT`); idle drift; vertical and horizontal layouts |
- A scene is designed in the film data: which words share a line and which role each takes (`Token`), and which object acts on which word.

## 13. Pitfalls
- A title box line holds about 2 words of Alexandria 900 at 118 px in vertical; a 3-word line overflows the frame. Split long questions into 3 lines (title boxes are not auto-fitted).
- Without per-word sizes, a wide word on a heavy line overflowed (rebuild S04, S12). Auto-fit now prevents it, but design the sizes (§5b) so the fit stays a safety net.
- Size ground decorations by the short side (`min(width, height)`), not the width, or the horizontal frame drowns in arcs.
- With a short lead (0.1 s) the old scene was still moving when the next phrase's first word arrived, so the two overlapped. The lead is now 0.22 s. If a phrase follows with no pause (gap 0), the old scene leaves while its last word is still spoken; that is accepted.

## 14. Open choices (for the user)
1. ~~Pilot content~~: the dental Arabic VO (user, 2026-12-08); language therefore Arabic.
3. ~~Object source~~: code first, Icons8 Liquid Glass Color only for missing subjects (user, 2026-12-08).
4. ~~Music~~: SFX only, no music bed (user, 2026-12-08).

## 15. Storyboard template (since 0.6.0; grammar fixed in 0.7.1)
`storyboard.md` = a table (one row per scene: start, VO, ground, type roles, object · action, keyframe) **plus** a `## Scene specs` section with one fenced block. That block is the contract (DECISIONS.md): `tools/specs.mjs` turns it into `scenes.gen.json`, and the film is built from that file only.
**The scene specs are the contract (since 0.6.1):** they are written from the §5b rules when the storyboard is made and corrected at the keyframe review. The re-run showed why: the specs rebuild the pilot with 0 differences, the rules alone do not (REBUILD-REPORT.md, "Re-run").

Grammar (one scene = a header line + indented lines):
```
S<id> first <word index> · <white|gray> · <transition>[ (set)][ · stars][ · align center]
  title: <tokens> / <tokens>            ← title box (hook / callback scenes)
  head:  <tokens> / <tokens>            ← lines above the object
  mid:   <tokens>                       ← big middle line (no object)
  foot:  <tokens> / <tokens>            ← lines under the object
  object: <name>[ (dotted)][ src=<icon file>][ · <param> = <word>[ +0.10 s], ...]
```
- `<word index>` = the caption index of the scene's first spoken word (`timing/captions.json`).
- Transition: `zoom`, `push`, `swipe`, `cut`. Add ` (set)` to force it; without it the auto rule applies (§8), and the word is only a note. Write `start` for the first scene.
- Tokens are the spoken words in reading order, as displayed (without a final `.`, `…`, `،`); `/` breaks a line. A spoken word that is not shown (the 2nd word of a number) is left out.
- Attributes in brackets, comma-separated: a role (`heavy`, `wide`, `title`, `script`, `naskh`; serif is the default), a colour name from `tokens.ts` (`indigo`, `redOrange`, `green`, `violet`, `amber`, `steel`, `ink`, …), `k 0.8`, `box`, `glitch`, `show 1500`, `count 750, ends on «دينار»`, `strike +0.30 s` or `strike on «وخمسمية» +0.1 s`.
- Object actions: `<param> = <word>` lands on that word's onset; `+0.10 s` shifts it. Param names are the object's own (`slashAt`, `glowAt`, `tapAt`, …; see `objects/`). An Icons8 object is `object: icon src=icons8-tooth-PFyzFw2NGL82.png · glowAt = …`; film.ts passes the imported file to `fromSpecs`.

Example (pilot S04):
```
S04 first 16 · gray · push
  head: والكرسي يبقى / فاضي(heavy)
  foot: على حسابك(wide, amber, k 0.55)
  object: chair (dotted)
```
