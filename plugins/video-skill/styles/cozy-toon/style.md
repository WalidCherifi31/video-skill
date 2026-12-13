---
name: cozy-toon
version: 0.6.0
status: approved (2026-12-13): look, pilot storyboard, keyframes (both formats), motion, sound and finals approved by the user; no second test (user's choice)
orientations: [vertical, horizontal]
text_directions: [rtl, ltr]       # planned; neither checked yet
source_reference: user's reference video "Video 01.mp4" (20.0 s, 720×1280, 24 fps, no voice-over, SFX + quiet tonal bed, −15.2 LUFS); frame sheets in references/
---

# Cozy Toon

> Draft written from the analysis of the user's reference video (2026-12-13). The video is not stored in the style: a study copy sits in `videos/_refs/cozy-toon/` (git-ignored, never shipped). `references/` holds frame sheets for study only: `frames-0.5s.jpg` (one frame every 0.5 s), `hero-frames.jpg` (four full frames: content, overwhelmed, productive, proud), `beat-2-to-4.jpg` (9.5–15.5 s every 0.25 s), `transitions.jpg` (every frame around the dissolve, the run-through and the two cuts), `audio-spectrogram.jpg`.
> **Two system rules change the reference (DECISIONS.md: the system rule wins):**
> 1. The reference art is **AI-generated** painterly 2D (soft brush texture, painted room). We may not use AI images (#7), so this style is a **code-drawn reconstruction**: an SVG room, an SVG character with an expression rig, and SVG marks. Flat shapes + soft light + a fine paper grain stand in for the brush texture. It will look cleaner and flatter than the reference; the look test (§14) shows by how much.
> 2. The reference has **no voice-over and no captions**. The system needs a script, a VO and full word-synced captions, so §5 is designed for this style, not measured.
> We adopt the **style** (one relatable character, a feeling told by face + floating symbols, a warm room, small mood swings), never the reference's story as a script, the lettering on the jacket, or the real app logos in its bubbles.
> Pixel values are measured on a 720 px wide, compressed file and scaled × 1.5 to 1080: read every one as ≈. **TBD** = decided during the pilot.

## Changelog
- 0.6.0 (2026-12-13): **approved** by the user on its pilot «راتب شهر واحد» (look, storyboard, keyframes both formats, motion, sound, finals); no second-VO test (user's choice). `templates/film.ts` + `templates/shots.tsx`, `tools/shot-frames.mjs`; §14 closed; §15 says how a video is built (no spec tool).
- 0.5.2-draft (2026-12-13): pilot finals **approved** (user). Next: second-VO test, or skip it and approve the style.
- 0.5.1-draft (2026-12-13): pilot sound draft v01 **approved** (user). Finals rendered: vertical + horizontal 1080p, −14 LUFS. Waiting on approval.
- 0.5.0-draft (2026-12-13): pilot motion draft v01 **approved** (user). Sound (§11): `components/sfx.ts` places the film's own sounds by reading what each shot draws (pops by icon, cards, ✓, strikes, poofs, dissolves; same role within 0.25 s once), story actions per video; SFX ≈ 13.5 dB under the voice. Pilot sound draft v01 **waiting on approval**.
- 0.4.0-draft (2026-12-13): pilot horizontal keyframes **approved** (user). All 19 pilot shots built for motion draft v01. `Person`: fixed elbows for hands held close to the body (`chin`, `phone`, or `elbows` per shot), new pose `us` (raised hand towards the viewer); `photo` icon redrawn as a picture (it read as a real app logo); sofa back keeps its approved curve inside the vertical frame. Motion draft v01 (540p, voice only) **waiting on approval**.
- 0.3.1-draft (2026-12-13): pilot vertical keyframes K1–K5 **approved** (user). Horizontal layout (§2): the vertical composition **boxed** (`BOX` 0.62) into the middle of the wide frame, the room drawn wider so it carries on to both sides (clinic: waiting chairs, window, certificate / door, poster, cabinet; home: window, floor lamp / bookshelf, picture, plant); caption y 905, 68 px. Pilot horizontal H1 (01) / H5 (19) **waiting on approval**.
- 0.3.0-draft (2026-12-13): pilot storyboard v1 **approved as proposed** (user): two places joined by dissolves (§8), no end card (§14). Film engine `ToonFilm.tsx` (shots, 2D camera, cuts in the pause, dissolves, captions); `Person` (standing, any place and size, arms by IK, poses), outfits (jacket, doctor's coat, scrubs); `ClinicRoom`; new symbols and `cards.tsx` (search bar, result card, website card, price tag, fingerprint, poof). Pilot keyframes K1–K5 (v02) **waiting on approval**.
- 0.2.1-draft (2026-12-13): pilot chosen by the user: «راتب شهر واحد» (`videos/2026-12-13-one-month-salary/`, their script + a Kuwaiti female VO, 87.4 s). §9: one-word captions need the fine timing pass (`styles/story-telling/tools/timing-fine.py`). Storyboard v1 waiting on approval; it proposes a second place (§8, §14).
- 0.2.0-draft (2026-12-13): **look approved** (user). Name **kept: `cozy-toon`**. Captions = the **story-telling caption** (§4, §5): every spoken word shown, one at a time, white Cairo 900 with an ink outline; the phrase sticker is dropped. The **hero adapts to each video's script and voice-over** (§6, §7): who they are is cast from the script and the voice, what they do follows the voice on its words. Look test re-rendered with the new captions.
- 0.1.1-draft (2026-12-13): sound settled by the user: **voice-over + SFX, no music** (§11). Look test built in code (`components/`, `index.tsx`): side room + front room, hero rig with swappable face parts, mood symbols, phrase sticker caption in Cairo 900; stills + 5 s silent clip in `videos/_checks/cozy-toon-spike/`, **waiting on approval**.
- 0.1.0-draft (2026-12-13): created from the reference analysis. Nothing built yet; no `index.tsx`. Name `cozy-toon` is a working name (user may rename).

## 1. Identity
- **One character, one feeling at a time.** A ball-headed cartoon person lives through a small, relatable moment (overwhelmed → fed up → gets going → proud). The face carries the story: eyes, brows, mouth, sweat, eye bags.
- **Feelings become symbols that float round the head:** alert bubbles (`!`), chat bubbles (`…`), envelopes, documents, sweat drops, vibration zig-zags, a ring of symbols orbiting the head, then ✓ bubbles, trophies, hearts, stars, thumbs-up and sparkles when it turns good.
- **A warm, lived-in room** as the stage: sofa, coffee table with books and papers, bookshelf, wall clock, desk with a lamp and a monitor, a plant, a pendant lamp. Beige-peach walls, a soft diagonal light beam from the top right, everything a little muted; the character is the darkest, sharpest thing in the frame.
- **The wall clock is the timekeeper.** It is in every shot; its hands jump forward to say time is passing, and once it spins with swirl lines (the "look at the time" moment).
- **Cartoon drawing:** thick dark outlines on the character (head, hands, clothes), arms and legs as **single round-capped black strokes** with mitten hands, a big round head (no ears, no hair), dot-and-white eyes, tiny mouth. Props are softer: thin brown-grey outlines, flat fills, soft shading.
- **What it is not:**
  - not `story-telling`: that one is a **3D** cut-away world told as a problem → fix chain, with labels and verdict badges over a world that keeps growing. This one is **flat 2D**, one character in one room, told by emotion and floating symbols; ✓ here is a mood symbol, not a verdict;
  - not `pictogram-motion` (flat symbols on a plain ground, no characters), `kinetic-editorial` (type is the picture), `teal-noir` (dark product shots), `lowpoly-diorama` (faceted 3D night street);
  - not painterly AI art, not realistic, no photos.

## 2. Formats
| | Vertical 1080×1920 (reference) | Horizontal 1920×1080 |
|---|---|---|
| Stage | the room full bleed; floor / table line at y ≈ 1500–1700 (front view) | **boxed**: the vertical composition scaled × 0.62 into the middle (top and bottom ≈ 4 % cropped); the room is drawn from x ≈ −1100 to 2200, so it carries on to both sides |
| Character (sitting, side view) | head Ø ≈ 430 px, centre ≈ (640, 900) | × 0.62 (boxed) |
| Character (standing, front view) | head Ø ≈ 350 px, centre ≈ (540, 570); feet at y ≈ 1650 behind the table (pilot clinic: Ø 324, centre (330, 768), feet y 1790) | × 0.62 (boxed) |
| Close-up | head Ø ≈ 620 px, centre ≈ (640, 520), cut off at the waist (a camera zoom ≈ 1.6–2 on the same room) | × 0.62 (boxed), the zoomed room on both sides |
| Floating symbols | in a band round the head, ≈ 250–450 px from its centre, never over the face | same |
| Caption word | centred x 540, **y ≈ 1470**, fixed all film (§5); the bottom ≈ 15 % stays plain (app buttons) | centred x 960, y ≈ 905 |
- Reference is 24 fps; the system runs at **30 fps**. Frame counts below are given at 30.
- The character always fills ≈ 35–60 % of the frame height. The face is never covered by symbols or captions.

## 3. Colour
| Role | Colour (≈) | Replaceable? | Where |
|---|---|---|---|
| wall | `#E6C59B` lit, `#C9A27E` shade | locked | back wall |
| light beam | `#E3C4A2` → transparent, 30° from top right | locked | soft diagonal over the wall |
| floor | `#B98A64` wood, rug `#D9B48E` | locked | |
| wood | `#93582C` furniture, `#76413B` table top | locked | shelves, table, desk |
| sofa | `#5E6B70` slate (side view), `#7E8C88` grey-green (front view) | **brand-replaceable** (muted tones only) | |
| cushions | `#E9A65A` ochre | **brand-replaceable** (accent) | the room's one warm accent |
| skin | `#EDB688`, shade `#D79C6E` | locked | head, hands |
| outfit | jacket `#3A3631`, tee `#5A554E`, pants `#2D2925`, shoes white + grey | jacket **brand-replaceable** (dark tones only) | the hero |
| ink | `#1A1612` | locked | character outlines and limbs |
| prop line | `#6B4A35` | locked | thin outlines on props |
| mood: stress | alert red `#E5483D`, chat blue `#3D8EE6`, paper white `#F6F3EE` | locked | bubbles while it goes badly |
| mood: good | ✓ green `#34A853`, gold `#F4B731`, heart `#E5483D`, like blue `#3D8EE6` | locked | bubbles when it turns good |
| sweat | `#8FD0F2` with white shine | locked | |
- **Contrast guard:** the hero's jacket stays ≥ 4.5:1 against the sofa and the wall; a brand colour that fails falls back to `#3A3631`. A sofa / cushion brand colour within ΔE 20 of the wall falls back to the style colour.
- A fine paper grain (≈ 4 % noise, static) and a soft vignette sit over the whole frame to warm the flat fills.

## 4. Typography
- **One face: Cairo** (OFL, bundled in `assets/fonts/`, as in `story-telling`). Weight **900** for the caption word, 800 for any other text.
- Caption word (user, 2026-12-13: the story-telling caption): **74 px** vertical / 68 px horizontal, **white**, ink `#1A1612` outline ≈ 7 px outside the letter (14 px stroke behind the fill, round joins), soft shadow 0 5 px 3 px at 35 %.
- Symbol text (a number on a badge, «٣» unread): 20–40 px, white on the bubble colour.
- A caption wider than 860 px (vertical) scales down to fit.

## 5. Captions: the story-telling caption (user, 2026-12-13)
The reference has no captions. The user chose the caption of `story-telling` ("use it as storytelling, so all the captions should be showing"):
- **Every spoken word is shown**, the whole VO, **one word at a time** (meets DECISIONS.md: full, word-synced captions).
- The word **swaps hard** on its onset: no fade, no overlap with the old one. It lands at **1.11 × and settles to 1 × in 5 frames** (ease out).
- It stays until the next word, also through pauses.
- **Pairs:** a word spoken in under 0.16 s shares the screen with the next word («وكل شي»).
- White only, no coloured words: colour belongs to the symbols. Punctuation is not shown.
- **At a cut the first word of the new shot appears 1 frame after the cut**, so no old word hangs over a new shot.
- Fixed place for the whole film (§2): below the hero's chest, never over the face, the clock or a symbol that is landing.
- Code: `captionTrack` + `WordCaption` in `components/Caption.tsx` (the same rules as `story-telling`'s, own copy).

## 5b. Scene design: the mood arc
**The rule (from the reference):** a film is one character's **mood arc** in 4–6 beats. Each beat = one feeling = one framing. The arc turns once, hard, in the middle, on a decision.

| Beat | Reference (s) | Feeling | Face | Symbols | Body |
|---|---|---|---|---|---|
| **calm** | 0.0–1.5 | fine, absorbed | smile, eyes on the phone | phone glow | relaxed, sunk in the sofa |
| **pile-up** | 1.5–9.8 | overwhelmed, drained | brows up, eye bags, flat mouth, sweat | `!` and chat bubbles, envelopes, papers burst out and **orbit the head**; vibration zig-zags round the phone | trembling lines, slumping |
| **shock** | 10.2–12.0 | "it's too much" | eyes wide, mouth open | app bubbles spill out of the phone, sweat drops fly off | |
| **turn** | 12.0–15.4 | fed up → decides | squint, frown | the clock spins with swirl lines | puts the phone down, stands, rolls up sleeves (dust puffs), fists |
| **action** | 15.4–17.1 | doing it | determined smile | ✓, trophy, heart bubbles pop one by one; sparkles | runs in, stacks books |
| **care** | 17.1–18.4 | small reward | eyes shut, cheeks full | | close-up: drinks water |
| **proud** | 18.4–20.0 | done, proud | calm smile | big ✓ bubble, trophies, stars, likes, sparkles round him | hands on hips, front view, wide |

- **Voice first (user, 2026-12-13: the character adapts to the voice-over and the script):** every beat opens on the clause that names the feeling; the hero's face, pose and action change on the word that says them, and each symbol lands on the word that names it (a message → a chat bubble; "time" → the clock). The mood arc above is the reference's; a video's arc comes from its own script, not from this table.
- **Plant and pay off:** the phone put down in the turn stays on the table to the end; the clock is in every shot.
- **One new symbol at a time** while it builds; at most ≈ 8 symbols in the orbit; the good symbols replace the bad ones, never mix with them.
- The arc fits promos: the **pile-up / shock** is the customer's pain, the **turn** is the moment the product enters (e.g. on the phone screen or the desk), **action / proud** is life with the product. The offer goes on the last beat (TBD: the last caption on the proud pose, or an end card, §14).

## 6. Objects / visual vocabulary
- **Code only** (SVG in React). No AI images. No image files except fonts.
- **The hero is cast per video (user, 2026-12-13).** Who the hero is follows the script and the voice-over: a woman's voice → a woman, a dentist → scrubs, a shop owner → behind a counter, a Gulf audience → Gulf dress where the script fits it (dishdasha, abaya, shayla). What stays the same in every film is the **drawing**: the ball head, big eyes, stick arms, mitten hands, ink outline, flat fills. The reference's charcoal jacket is only the default outfit. The storyboard names the cast (§15).
- **Character rig** (look test built: `Hero.tsx`; variants added when a script needs them: hair, headwear, outfit kinds, props held): head circle with outline; face parts as swappable shapes: eyes (open, wide, half, shut-happy `^ ^`, squint, angry), brows (up-worried, flat, down-angry), mouth (smile, flat, open-O, open-shock, puff-cheeks, frown), eye bags, sweat drop, blush. Body: jacket + tee + pants as filled shapes; arms and legs as stroked paths between joints (shoulder → elbow → wrist, hip → knee → ankle) so poses are joint angles; mitten hands, sneakers. Views: side-sitting, front-sitting, front-standing, three-quarter running, close-up.
- **Room kit** (to build): back wall + beam, pendant lamp, wall clock (hands driven by time), bookshelf with books, cork board with notes, desk + lamp + monitor + chair, plant, framed picture, sofa (two views), cushions, coffee table with books, papers and sticky notes, glass of water. Two framings of the same room (side and front) must match: same colours and objects.
- **Symbols** (to build, generic, no real app logos): `Bubble` (round speech bubble with icon: `!`, `…`, ✓, heart, trophy, thumbs-up, star, envelope, document, bell), `AppTile` (rounded square, generic glyph, colours from the mood palette), `Sweat`, `Zigzag` (vibration), `Swirl` (motion arcs round an object), `SpeedLines`, `Puff` (dust), `Sparkle` (4-point star), `Orbit` (a ring that carries bubbles round the head).
- **Icons8:** allowed for a missing glyph inside a bubble (Fluency or Color style, PNG, stored per video), never for the character or the room.
- Every new subject is drawn with the same rules: flat fill, one shade, thin prop line; anything held by the hero gets the ink outline.

## 7. Motion
| What | How (frames at 30 fps) |
|---|---|
| bubble / symbol pop | 0 → 1.12 → 1 in 6, from the head outwards, ≈ 4–6 frames apart in a burst |
| orbit | bubbles join a tilted ellipse over the head, one turn ≈ 3 s |
| sweat drop | appears on the head, slides 20 px, then flies off on a shock |
| vibration | zig-zags flash beside the phone at 8–10 Hz for ≈ 0.5 s; the hand shakes 3 px |
| face change | a hard swap (no tween) of eyes / brows / mouth, with a 1-frame squash of the head (1.03 × 0.97) |
| clock jump | the minute hand jumps; the spin = 1.5 turns in 20 frames with swirl lines |
| pose change | joint angles ease over 6–10 frames with a small overshoot |
| idle | always alive: breathing (torso 1.5 %, ≈ 3 s), blink every ≈ 2.5–3 s, slight head sway |
| talking | only when the VO **is** the hero (first person): the mouth opens while a word is spoken and closes in every pause (as `story-telling`); a narrator VO leaves the mouth to the expression |
| sparkle | twinkles (scale 0 → 1 → 0 in 10) at random spots round the good symbols |
- An action starts on the word that names it (± 1 frame). Good symbols pop **after** the action that earned them (≈ 4 frames).
- The reference moves on 2s (12 drawings / s, painted video); we animate on 1s but keep pose holds so it still reads as cartoon timing.

## 8. Transitions
Measured frame by frame (`references/transitions.jpg`):
| Kind | Reference | Rule |
|---|---|---|
| **dissolve** | 9.8–10.25 s (≈ 0.45 s): side view → front view of the same room | a change of view inside the same feeling, or into a new beat in the same place |
| **run-through** | 15.4–15.75 s: the hero runs off frame right with speed lines; cut; he enters the next shot from the left, speed lines trailing | the hero changes place in the room |
| **hard cut, closer** | 17.08 s: wide → close-up (drinking) | a small private moment |
| **hard cut, wider** | 18.42 s: close-up → wide front view | the ending / reveal of the result |
- No wipes, flashes, zooms or graphic transitions.
- **A change of place is a dissolve** (user, 2026-12-13, pilot: clinic ↔ patient's home); inside one place, hard cuts closer or wider. A film keeps to 1–2 places.
- Cuts sit in a pause of the VO (the reference's two cuts sit on its two silences, 15.18–15.56 and 18.19–18.50 s).

## 9. Timing & sync
- Word timing: `tools/timing.sh <video> <lang>`, then the fine pass `python3 styles/story-telling/tools/timing-fine.py <video> <lang>`: the captions show one word at a time (§5), so every timing error shows. Check the words it reports as starting inside a pause (pilot: «٧٥٠» moved by hand onto its sound).
- Cut in the pause before a clause, ≈ 0.17 s before its first word; the first caption word of the new shot shows 1 frame after the cut.
- A beat is 1.5–6 s (reference: 1.5, 8.3, 1.8, 3.4, 1.7, 1.3, 1.6 s). A pile-up may run long if the symbols keep arriving (one every ≈ 0.4–0.6 s).
- The first word starts within 0.2 s of the first frame; the film ends ≈ 0.5–0.8 s after the last word, on the proud pose (no end card, §14).

## 10. Camera
- **Locked-off framing**, as if drawn: no pans or rotations. A very slow push-in (≈ 3–5 % over a shot) is allowed to keep a long shot alive.
- Framings: **side** (sitting, three-quarter from the right), **front wide** (sofa, table in front), **desk** (bookshelf + desk), **close-up** (head and shoulders). A film uses 3–4 of them.
- Distance changes only at cuts (§8).

## 11. Sound
- Reference (measured on the spectrogram and the level): **no voice; SFX on almost every action** (notification pings on each bubble, buzzes on the vibration, ticks on the clock, whooshes on the throw and the run, a ding / chime on the ✓ bubbles) over a **quiet sustained tonal bed** (low band ≈ −37 to −45 dB) that **drops out at the two beat breaks** (≈ −55 to −63 dB at 15.2 and 18.2 s). Integrated −15.2 LUFS, peaks −0.2 dBFS.
- **Rule (user, 2026-12-13): voice-over + sound effects, no music bed.** The reference's tonal bed is not adopted. SFX are picked per video from Soundza (DECISIONS.md), stored in `videos/<slug>/sfx/`.
- **The style places the film's own sounds; the video never lists them** (`components/sfx.ts`, `planCues` reads what each shot draws, frame by frame):
  | Role | When (hit) | Pilot sound, gain before `SFX_LEVEL` 0.25 |
  |---|---|---|
  | `dissolve` | every place change, on the cut; hard cuts silent | soft low whoosh, 0.4 |
  | `pop` / `pop.<icon>` | a bubble pops (its fullest frame, ≈ 2 frames after it shows) | pops taking turns 0.35; `check` ding 0.4, `dm` / `okchat` chat ping 0.35, `bell` bell 0.45, `missed` phone buzz 0.55, `calendar` page flip 0.55, `envelope` card deal 0.6, `coin` coin 0.4 |
  | `card` | a search bar, result card or website pops | bright thump, 0.45 |
  | `price` | a price tag pops | coin, 0.4 |
  | `check` | a ✓ lands on a card | ding, 0.3 |
  | `cross` | a red strike starts | dull knock, 0.45 |
  | `poof` | a dust cloud starts | soft puff of smoke, 0.55 |
- The same placed role within **0.25 s** plays once (a ring of seven message bubbles, ✓ landing every 0.15 s): bursts thin out instead of rattling.
- **Story actions** the picture can't tell (taps, typing, clock ticks, whooshes of things flying, a dash, sparkles): the video lists `[role, word, seconds after, gain]` (pilot: `ACTIONS` in `shots.tsx`). Typing = 3–4 keys; a running clock = ticks 0.18–0.24 s apart; a flying object = one soft air whoosh as it crosses; a dash = cartoon zip.
- The style owns the rules, the video owns the sounds (`videos/<slug>/sfx/`: files, `manifest.json` with peaks from `tools/sfx_peaks.py`, `SOUNDZA-LICENSE.txt`, `index.ts` = the role → sound book). Files from an earlier approved kit may be reused (`from_kit`). A sound is placed by its **peak**.
- Sound stems for checks: the video's `variants` `sfx` (effects alone) and `vo` (voice alone), rendered with `--codec=wav`.
- SFX sit ≈ 12–15 dB under the VO; no sound in a pause before a cut, as in the reference. Master −14 LUFS, ≤ −1 dBTP (`tools/master.py`).

## 12. Components
- `index.tsx`: engine entry (`defineStyle`); today it renders only the look test.
- `components/palette.ts`: the colour roles (§3).
- `components/Hero.tsx`: the hero rig. `Head` (face parts: `eyes` open / half / wide / happy / squint / shut, `brows` none / worried / flat / angry, `mouth` smile / grin / flat / frown / shock / puff, `bags`, `sweat`, `blush`; `look` moves the pupils, `turn` the face for a three-quarter view, `squash` for a face swap), `Tube` (outlined pants), `Hand`, `Phone`, `Drop`; poses `HeroSit` (side, phone) and `HeroStand` (front, hands on hips) as joint points.
- `components/Room.tsx`: `RoomSide`, `RoomFrontBack` + `CoffeeTable`; parts `Wall` (gradient + light beam), `Clock` (hands from minutes, `spin` swirl), `Bookshelf`, `Plant`, `PendantLamp`, `Cushion`. The background props sit under a 1.4 px blur (`#ct-depth`) so the hero stays the sharpest thing.
- `components/symbols.tsx`: `Symbol` (a white speech bubble with an icon: alert, chat, mail, doc, bell, check, trophy, heart, star, like, app; optional red count; pop 0 → 1.12 → 1), `Sparkle`, `Zigzag`, `Defs` (filters), `Finish` (paper grain + vignette).
- `components/Caption.tsx`: `captionTrack` (words → one-word track, pairs, first word 1 frame after a cut) and `WordCaption` (the story-telling caption, §5).
- `components/fonts.ts`: Cairo 800 / 900 (copied from `story-telling`, OFL).
- `components/LookTest.tsx`: the look test (approved; 5 s, vertical, silent, sample Arabic words): `videos/_checks/cozy-toon-spike/` (composition `CozySpike-vertical`).
- `components/ToonFilm.tsx`: the film engine. A film = `words` (timing/captions.json) + `shots`; each shot = first `word`, `in` (`cut` / `dissolve`), `cam` (start → end: world point at the frame centre + zoom; a close-up is a zoom on the same room), `scene(c)` in world space, `fx(c)` (symbols) in screen space. `c.at(i)` = when word i is heard, `c.S(x, y)` world → screen, `c.ramp`, `c.pop`. Cuts in the pause 0.17 s before the first word (`cutFrames`), dissolves 14 frames centred on the cut, one-word captions on top.
- `components/Hero.tsx` also: `Person` (front standing, `x, y, s`, `outfit`, `pose` = named hand places `hips / down / chin / point / give / thumb / phone / shrug` or two hand points, arms by two-bone IK, `hold` = something in the right hand), `OUTFITS` (`jacket`, `doctor` = white coat over teal scrubs, `scrubs` = green).
- `components/Room.tsx` also: `ClinicRoom` (tooth poster, wall calendar that flips, dental chair with lamp and tray, back counter), `WallCalendar`.
- `components/cards.tsx`: `SearchBar` (typed query), `ResultCard` (rank, stars, ✓ / ✗, empty results), `WebCard` (a website: «احجز» button, fingerprint, ✓ bookings), `PriceTag`, `Fingerprint`.
- `components/sfx.ts`: sound rules (§11): `planCues`, `SFX_LEVEL`.
- `components/symbols.tsx` also: icons `envelope` (pay), `calendar` (number + month), `braces`, `question`, `dm`, `okchat` (green ✓ chat, no app logo), `missed` (call), `repeat`, `coin`, `photo` (photo app, no logo), `clinic`, `text`; `cross` (red strike), `Poof`.
- `ToonFilm` horizontal: `BOX` = 0.62, caption y 905 / 68 px; `Wall` gradient in user space (0–1080) so the wider wall keeps the vertical colours.
- To build: speed lines, swirls on objects, running pose, sitting front view, `sfx.ts`.

## 13. Pitfalls
- Scene detection at threshold 0.25 finds only 2 of the 4 changes: the dissolve and the run-through need a low threshold (≈ 0.06) plus frame-by-frame strips.
- Whisper invents speech on a track with no voice (an English sentence repeated, an Arabic subtitle credit): check a spectrogram before trusting a transcript.
- Colour samples on a compressed painterly frame land on outlines easily; average a 7×7 patch and check by eye.
- First look test: the eyes were too small (rx 0.15 of the head radius) and read as a different character. The reference's eyes are ≈ 0.2 r wide and 0.23 r tall, almost touching; brows and mouth are bold. Keep the features big.
- Limbs drawn as one smooth curve through the knee or elbow look like rubber; use straight segments with round joins (`pts`), so joints read.
- A tall jacket slab makes the hero look like a box: torso height ≈ 1.1 × head diameter (front), shoulders rounded.
- We see the **back** of the phone (dark, camera bump); the screen light falls on the face.
- A giving arm bent outwards crossed the colleague's face: an arm reaching across the body bends **inwards** (`give`, `chin`, `phone`).
- Symbols at the look test's size (≈ 0.95) look lost in a wide clinic shot: in wide shots use ≈ 1.6–1.7 (bubble Ø ≈ 150 px); an orbit hugs the head (centre ≈ 240 px above the head centre, not 300).
- A thumbs-up in a close-up must stay inside the frame: check hand positions at the close-up's zoom.
- Two-bone IK folds a hand held near its own shoulder (envelope at the chest, hand to the chin, phone in both hands) into a sharp spike: give those poses a fixed elbow (`ELBOWS` / `elbows`).
- A pointing hand must not land on another character's face: aim at the chest (shot 14).
- Off-frame entrances and exits (search bars flying past, a character running out, envelopes flying away) start and end beyond x ≈ −1100 / 2200, or the horizontal frame shows them pop in or vanish.
- Any change to shared code (poses, icons, rooms) is followed by a pixel diff of every approved keyframe against its approved still.
- Every room part that touches the vertical frame's edge (wall, floor, sofa, light beam) must run past it, or the horizontal frame shows a hard edge; wall gradients in user space, not bounding box.

## 14. Open choices
1. ~~**Name.**~~ Settled 2026-12-13 (user): `cozy-toon`.
2. ~~**Look.**~~ Approved 2026-12-13 (user): the code-drawn look test (`videos/_checks/cozy-toon-spike/`).
3. ~~**Captions.**~~ Settled 2026-12-13 (user): the story-telling caption, every word shown (§5). Face: Cairo.
4. ~~**Sound.**~~ Settled 2026-12-13 (user): voice-over + SFX, no music (§11).
5. ~~**The hero.**~~ Settled 2026-12-13 (user): cast per video from the script and the voice-over (§6); the drawing stays the same.
6. ~~**End of a film.**~~ Settled 2026-12-13 (pilot): no end card; the offer is the last caption on the proud pose with the good symbols.
7. ~~**Pilot.**~~ Settled 2026-12-13 (user): «راتب شهر واحد», the user's script + VO (`videos/2026-12-13-one-month-salary/`).
9. ~~**Two places in one film.**~~ Settled 2026-12-13 (pilot storyboard approved): 1–2 places, joined by dissolves (§8).
8. ~~Horizontal layout.~~ Settled 2026-12-13 (pilot H1 / H5 approved): boxed (§2), as `story-telling`.

## 15. Storyboard template
Table, one row per beat:

| # | Time | VO clause | Beat (mood) | Framing | Face @ word | Body / action @ word | Symbols @ word | Clock | Transition in | Muted read |
|---|---|---|---|---|---|---|---|---|---|---|

Above the table: the **cast** (who the hero is, from the script and the voice: look, outfit, what they hold), the **room plan** (which framings the film uses, what is on the table and the desk, what the hero holds) and the **mood arc** in one line (e.g. calm → pile-up → shock → turn → action → proud).

**How a video is built (no spec tool, as `story-telling`):** the approved table is the contract; the pictures are written by hand in `videos/<slug>/shots.tsx` (started from `templates/shots.tsx`), modelled on the pilot (`videos/2026-12-13-one-month-salary/shots.tsx`, shipped in the plugin as `examples/clinic-toon`). One `Shot` per row: `id`, first `word`, `in` (`cut` / `dissolve`), `cam` (start → end), `scene(c)` (room + cast, faces by word with `faceAt`), `fx(c)` (symbols and cards on their words with `c.pop(c.at(i))`). Story sounds go in `ACTIONS` at the bottom of the same file. Every correction goes into the table first, then into `shots.tsx`.
- Keyframe stills: `L=$(node styles/cozy-toon/tools/shot-frames.mjs videos/<slug>)` gives each shot's start and end (`01a:8 01b:155 …`); for a key moment use its word's frame + 8 (the pop has settled). After a change to shared components, pixel-diff every approved still against a fresh render (§13).
