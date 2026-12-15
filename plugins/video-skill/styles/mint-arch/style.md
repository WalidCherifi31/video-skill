---
name: mint-arch
version: 0.6.0
status: approved (2026-12-15): pilot storyboard, keyframes (both formats), motion, sound and finals approved by the user; no second test (user's choice)
orientations: [vertical, horizontal]
text_directions: [rtl, ltr]       # rtl proven on the pilot; ltr not yet tried
source_reference: user's Instagram reel Dg23GeMJ57x (64.7 s, 1080×1920, 30 fps, Egyptian Arabic VO, no music, no SFX found, −14.2 LUFS, LRA 2.2 LU); frame sheets in references/
---

# Mint Arch

> Written from the analysis of the user's reference reel (2026-12-14). The reel is not stored in the style: a study copy sits in `videos/_refs/mint-arch/` (git-ignored, never shipped). `references/` holds study sheets only: `frames-0.5s-1…4.jpg` (one frame every 0.5 s, 0–64 s), `hero-frames.jpg` (six full frames: portrait + chip, phone + notification, chair + tag, clock card, columns, end card), `transitions.jpg` (0.1 s strips round five scene changes), `cuts-30fps.jpg` (every frame round the three hard cuts), `word-reveal-30fps.jpg` (every frame of a two-word reveal), `audio-spectrogram.jpg`, `font-compare.png` (reference headline against Cairo 800 / 900 and Alexandria 700 / 800).
> **The reel is a third-party brand's ad** (a loyalty-card product for barbershops). As with `lowpoly-diorama`, we take the **style** only: never its script, its brand name or logo, its end card wording, or its comment call to action. The pilot is a new script for one of the user's own brands (§14).
> Measured on the 1080 × 1920 file, so pixel values are direct; compressed video, so read them as ≈.

## Changelog
- 0.6.0 (2026-12-15): **approved** by the user on its pilot «ما طلعت بالجواب» (storyboard, keyframes both formats, motion, sound, finals); no second-VO test (user's choice). `templates/film.ts` + `templates/shots.tsx`, `tools/scene-frames.mjs`; §14 closed; §15 says how a video is built (no spec tool).
- 0.5.3-draft (2026-12-15): pilot finals **approved** (user). Next: second-VO test (or skipped by the user), then templates + plugin release.
- 0.5.2-draft (2026-12-14): horizontal fixed at the finals (§2): text column widened to lines ≤ 840 px, same centre (a 4-word line needed 69 px at 780, under the 72 px floor); stage band × 0.86 → × 0.84 (y 540 → 1826) so pieces down to vertical y 1822 fit (the 08 «نص مكتوب» chip and the 17 week row were cut). Pilot finals rendered, waiting on approval.
- 0.5.1-draft (2026-12-14): pilot sound draft v01 **approved** (user). Next: finals.
- 0.5.0-draft (2026-12-14): **sound** (§11): `components/sfx.ts` places the film's own sounds by reading what each scene draws (Pop + its `sfx` role, Stamp, Tick, Cross, Notice, Confetti); crossfades silent; story actions per video; `film.mix` stems. Pilot sound draft v01 (kit reused from the cozy-toon pilot, SFX 14.8 dB under the voice) **waiting on approval**.
- 0.4.1-draft (2026-12-14): pilot motion draft v01 **approved** (user). Next: sound.
- 0.4.0-draft (2026-12-14): UI kit in `stage.tsx`: `Phone` (black frame, clipped screen), `Bubble` (chat / speech, tail), `Typing` (three dots), `Notice` (notification card, slides down 40 px over 8 f), `Confetti`. Pilot: all 19 scenes built; motion draft v01 (540p, voice only, −14.0 LUFS / −1.5 dBTP). Chat bubbles pop on their first spoken word, never empty.
- 0.3.1-draft (2026-12-14): pilot horizontal H1 / H5 **approved** (user). Next: all scenes, motion draft v01.
- 0.3.0-draft (2026-12-14): **horizontal layout** (§2): the stage band of the vertical frame (y 540 → 1796) scaled × 0.86 on the left (x 70–999), the headline in a text column on the right (x 1000–1860, top 330, lines ≤ 780 px), the chip above it; ground drawn full frame. Scenes may turn the glow arch off (`glow: 0`, the end card). End card built (pilot 19): confetti (kept out of the vertical head band), «موقع» in a message bubble, «رسالة خاصة» chip, DR rising with a ✓. Approved vertical stills re-rendered: byte-identical. Pilot H1 (02) / H5 (19) waiting on approval.
- 0.2.1-draft (2026-12-14): pilot vertical keyframes K1–K5 **approved** (user). Next: horizontal layout (02 / 19).
- 0.2.0-draft (2026-12-14): **engine built** (`index.tsx`, `components/`: `MintFilm.tsx` scenes + 6-frame crossfades + chips, `Headline.tsx` storyboard notation → stacked headline with per-word blur reveal, sizes fitted by canvas measure, `stage.tsx` ground / glow arch / arch frames / avatar busts / pills / stamps / ✓ ✗ / AI ✨ cluster, `Chair3D.tsx` three.js dental chair on a podium, `fonts.ts`, `palette.ts`; Cairo 800 / 900 bundled in `assets/fonts/`). The engine throws if a headline does not match the word track or runs into its scene's stage. Pilot vertical keyframes K1–K5 rendered (`GL=angle`); waiting on approval.
- 0.1.3-draft (2026-12-14): pilot storyboard v1 **approved as proposed** (user). Next: engine + vertical keyframes K1–K5.
- 0.1.2-draft (2026-12-14): pilot chosen by the user: «ما طلعت بالجواب» (`videos/2026-12-14-not-in-the-answer/`, their script + a Kuwaiti female VO, 81.1 s), no brand named. Storyboard v1 waiting on approval.
- 0.1.1-draft (2026-12-14): user settled: name **kept `mint-arch`**; sound = **voice + soft UI SFX, no music** (§11); hero object in the arch = **3D with three.js** (§6), built from code primitives.
- 0.1.0-draft (2026-12-14): created from the reference analysis (headline sizes measured against Cairo 900 widths; colour word by word; up to three lines). Nothing built yet. Open choices in §14.

## 1. Identity
- **A clean, bright explainer on one calm stage.** Near-white ground, a huge soft mint **glow arch** behind everything, and one **arch frame** (a window rounded at the top, bright-green outline) in which the story's people appear. The stage never changes; only what stands in it does.
- **The voice is written on the screen as a stacked headline** at the top: one to three centred lines, a short lead-in on a normal line and the point on a big line, the key words in green and the rest in black, built word by word on the voice, each word sharpening out of a blur. The headline *is* the caption track (every spoken word is shown).
- **Flat vector people as busts in arches.** Friendly avatars (round faces, rosy cheeks, simple hair and beards, a plain coloured top) stand for "a type of customer". One arch = one person; three arches in a row = "three people"; two side by side = a conversation.
- **Small UI props explain the product:** speech bubbles, a phone lock screen with a notification card, calendar week chips (green ✓ / red dashed ✗), pill tags, a rotated stamp, a QR card, loyalty cards, a stopwatch badge, a clock card. Each one appears on the word that names it.
- **Chapters are numbered:** a white pill chip at the very top («① …», «② …», «③ …») stays on screen through its chapter, so the viewer always knows which part they are in.
- **Colour means something:** green = the good path, the product, the key word; red = the problem (late, lost, missed, cancelled).
- **What it is not:**
  - not `cozy-toon`: no room, no full-body character, no mood arc told by a face; here the people are small busts in frames and the **text and UI props** tell the story;
  - not `kinetic-editorial`: type is not the picture; it sits in a fixed head band above a picture;
  - not `pictogram-motion` (symbols, morphs, arc captions), `teal-noir` (dark), `lowpoly-diorama` / `story-telling` (3D worlds);
  - no photos, no dark grounds, no camera moves, no music.

## 2. Formats
| | Vertical 1080×1920 (reference) | Horizontal 1920×1080 |
|---|---|---|
| Chapter chip | white pill, centre x 540, y ≈ 155, ≈ 360 × 90 px, soft shadow | centred over the text column, y ≈ 280 |
| Headline block | centred x 540, max width ≈ 900 (x 90–990), top line glyph band from y ≈ 225; up to three lines, ≈ 110 px apart at 80 px (measured: lead 235–314, big key 360–507; three-line stack 237–335 / 365–469 / 505–609) | text column on the reading-start side (right for Arabic): x 970–1890, top y 330, lines ≤ 840 px, centred in the column (centre x 1430) |
| Stage (one arch) | arch frame x 272–808 (≈ 536 w), y 780–1498 (≈ 718 h), centred | the vertical stage band y 540 → 1826 scaled × 0.84 into x 70–977 (everything below the head band keeps its vertical layout; keep stage pieces above vertical y 1826) |
| Stage (three arches) | three arches ≈ 300 w × 330 h, 30 px apart, centred, tops y ≈ 680; number dots on the top of each | same, inside the stage band |
| Stage (two arches) | ≈ 400 w each, centred pair, tops y ≈ 1330 when the headline is long | |
| Props (phone, cards, clock card) | centred, width ≈ 600–700, between y ≈ 600 and 1750; may overlap the glow arch, never the headline | same, inside the stage band |
| Glow arch | ≈ 900 w, from y ≈ 600 to past the bottom, centred; blurred | stage side only |
- 30 fps in the reference and in the system.
- Nothing at the left / right 60 px; the bottom ≈ 10 % stays quiet (app buttons) except for the glow.

## 3. Colour
| Role | Colour (≈) | Replaceable? | Where |
|---|---|---|---|
| ground | `#F9FBFB` top → `#EFF5F4` bottom | locked | full frame |
| glow arch | `#CDEEE2` outline, ≈ 40 px wide, blurred ≈ 25 px, ≈ 70 % | follows `primary` (light tint) | behind the stage |
| primary (key words, cards, chips, number dots) | `#03885B` | **brand-replaceable** | key words, green chips, product cards |
| accent (arch stroke, ✓, glow source) | `#0CBB7A` | **brand-replaceable** (lighter partner of primary) | arch frame outline, success ticks |
| arch fill | `#E6F4EE` top → `#FFFFFF` bottom | follows `primary` (very light tint) | inside the arch frame |
| text | `#0F1A16` | locked | every headline word that is not a key word, bubble text, chip label |
| ghost (word not yet sharp) | text at ≈ 30 %, blurred | locked | word reveal |
| negative | `#DF3C44` | locked | red pills, ✗ strokes, late clock, dashed chips, stamps |
| surface | `#FFFFFF` + shadow `rgba(15,26,22,0.12)` 0 12 30 | locked | bubbles, chip, notification card, clock card |
| phone screen | `#089060` top → `#003828` bottom | follows `primary` (dark shade) | lock screen |
| people | skin `#E8BC92`, cheeks `#E9A091`; tops: blue `#336F9A`, rust `#B76230`, olive `#5E8A3E`; hair `#24170F` | locked | avatars |
- Contrast guard: a brand primary lighter than ≈ 4.5 : 1 on the ground falls back to `#03885B` for the key words (cards may keep the brand colour).
- Only two loud colours ever: green and red. Avatar tops are muted.

## 4. Typography
- Face: **Cairo 900** for the headline (closest match in `font-compare.png`: same letter shapes for ل ع ج; the reference is a touch heavier with bigger, Latin-style dots for «:» «.» «؟»). Cairo 700–800 for chip labels, bubbles, card text. Already in the project (`@fontsource/cairo`).
- Sizes (vertical), measured against Cairo 900 widths (`font-compare.png`, line widths in the stills): **normal line ≈ 80 px** («وبييجوا بعد» 428 px wide → 79; «جه عشان الحلاق» 596 px → 81); **big line ≈ 120–145 px**, a short key phrase on its own line, sized to fill ≈ 680–800 px of width («شهر ونص.» 680 px → 143; «العميل الجديد.» ≈ 120). Size goes by **line role**, not by colour: a long clause stays at 80 px on every line. Chip label ≈ 40 px, bubble text ≈ 40 px, card text 28–36 px (estimates, set at the look test).
- Line spacing ≈ 1.15; centred; RTL for Arabic.
- A key phrase ends with punctuation in its colour: «.» for a statement, «…» to carry on, «؟» for a question, «:» before a quote.
- Latin words inside Arabic (brand names, "QR", "regular") stay in the line, same face.

## 5. Captions: the stacked headline
- **Every spoken word is shown** (system rule) as the headline; there is no other caption.
- A **clause** (the VO from one pause to the next, ≈ 1–3 s, 2–7 words) is one headline of **one to three lines**, centred, built top to bottom. A short lead-in («عندك», «وبييجوا بعد», «والتلاتة بيقولولك:») sits on a normal 80 px line and the point lands under it on a **big line** («صالون حلاقة؟», «شهر ونص.»); a long clause runs on normal lines («جه عشان الحلاق / بتاعه كان زحمة…»).
- **Colour goes word by word:** the words that carry the point are green, the rest black, on any line («تلات **زباين…**», «كل واحد وليه **حل.**», «بتاعه كان **زحمة…**»). A big line may be all green («شهر ونص.») or all black («العميل الجديد.»). One to three green words a clause, never a whole long clause.
- **Word reveal (measured):** each word appears **on its own spoken onset** as a gray ghost blurred ≈ 12 px at ≈ 30 % opacity, and sharpens to full colour in **≈ 5 frames (0.17 s)**. No slide, no scale. Words fill in from the reading start (right in RTL).
- **Clearing:** when the next clause starts, the whole headline blurs and fades out in ≈ 4 frames while the first new word fades in. A lead-in line may **stay** while the line under it changes («وبييجوا بعد» → «شهر» → «شهر ونص.»), and a chapter title («النوع الأول:», green) stays as line 1 while one or two lines build under it (three-line stack: «النوع التاني: / العميل الـregular… / صاحب مكان.»; also «عميل؟ / إبعت الفيديو ده / للحلاق بتاعك…»).
- At a chapter start, the chapter title is the headline («النوع الأول:» green), then it shrinks into the **chip** at the top (with its number dot) and stays there through the chapter.
- Max ≈ 22 characters a normal line, ≈ 12 a big line; a fourth line is never needed: split the clause at its natural pause into two headlines.

## 5b. Scene design
- One **scene** = one idea of the VO = one stage arrangement (one arch, three arches, two arches, a phone, a card, a clock card, columns, end card). A scene may span several clauses; the headline changes on every clause, the stage only when the idea changes.
- The **picture answers the words**: «تلات زباين» → three arches pop in one by one; «أشوفك بعد أسبوعين» → a speech bubble over the middle one; «شهر ونص» → six week chips, two green, four red, and a red pill; «كامل العدد» → a red stamp on the arch.
- People are cast per video from the script (customer types, staff, owner); the same person keeps the same face, hair and top through the film.
- **Time passing is shown on the people:** hair grows, beards grow (the reference grows all three customers' hair on «شهر ونص»).
- A good / bad pair is shown as the same object in two states (green message → gray with a red ✗ drawn over; clock card green → red).

## 6. Objects / visual vocabulary
All drawn in code (SVG) unless §14 settles otherwise.
- **Arch frame:** rounded-top rectangle, `accent` stroke ≈ 10 px, light gradient fill, drop shadow; holds an avatar bust cut at the chest. Variants: large (one), small with a number dot on the top (row of three), medium (pair).
- **Avatar bust:** round face, ears, rosy cheeks, dot eyes, simple brows, small smile; hair / beard / top colour per person; expressions: smile, open-mouth surprise, worried. Mouth moves (open / closed) while the person's line is spoken.
- **Speech bubble:** white, rounded, black text, small tail pointing at the speaker; pops over the arch.
- **Week chips:** small squares «أسبوع N»: green filled = came, red dashed outline = missed, «؟» = unknown; a caption under the row («الميعاد», «✗»).
- **Pill tag:** red or green rounded pill with white text («شهر ونص»); **stamp:** rotated red rectangle with white text, lands with a small bounce.
- **Phone:** black frame, lock screen with date and big time, green gradient; a **notification card** (white, app icon, title, two lines, «الآن») slides down onto it.
- **Product cards:** green cards with a QR and stamp dots (here the brand's loyalty card; per video, the user's product).
- **QR card + scanning phone**, **stopwatch badge** («ثواني»), **no-download badge** (a crossed download arrow), **clock card** (white card, round clock, week chips under it; the clock and border turn red when late).
- **Columns:** three tall rounded columns with labels (three places); an avatar token moves between them; the chosen one lights up green.
- **Message bubble:** green filled = a message the owner would send; turns gray and gets a red ✗ drawn over it when that is the wrong way.
- **Reserved tag:** a green-outlined label rotated on the object («محجوز: …»).
- **End card:** big green brand word, a one-line call to action above, the logo under it, a green gift pill, soft confetti dots in green / mint drifting.
- **Hero object in the arch (user, 2026-12-14): 3D with three.js** (`@remotion/three`, already in the project; renders need `--gl=angle`), built from code primitives, styled to sit in the flat stage: soft studio light, green body from `primary`, white podium with a mint rim, slow turn. Used for the film's subject (the reference: a barber chair on a podium, with a barber pole and a wall clock beside the arch) at the hook and the return; per video the object follows the script. Side props (pole, clock) stay flat SVG.

## 7. Motion
- **Stage objects pop:** scale 0.85 → 1.04 → 1 with a fade, ≈ 8 frames, on the word that names them; rows of three pop one after another ≈ 4 frames apart (reading order).
- **Cards and notifications slide:** notification from y −40 with a fade, ≈ 8 frames; product cards rise from below the arches, staggered.
- **Drawn marks:** a red ✗ draws its two strokes in ≈ 6 frames; ✓ the same in green.
- **State changes** happen in place (green → gray, hair grows, clock hands spin a turn and turn red) in ≈ 8–12 frames.
- Idle: nothing drifts except the end card's confetti. The stage is calm; motion comes only on words.
- Avatar mouths open and close while the person's quoted line is heard.

## 8. Transitions
Measured in `transitions.jpg` and `cuts-30fps.jpg`:
- **Default: quick crossfade ≈ 5–6 frames** between stage arrangements, the ground and glow arch staying put. When an arch survives (three → one), the kept person grows into the single arch while the others fade.
- **Phone over the stage:** the phone fades and scales in over the arch (and back out to a person), ≈ 6 frames.
- **Hard cut** only when the layout changes completely on a chapter turn (portrait → columns, 40.6 s) or for a state switch that should snap (message green → gray at 33.8 s, then the ✗ draws).
- **End card:** the stage blurs into the confetti field, ≈ 8 frames.
- The headline transitions on its own clock (§5): it does not wait for the stage.

## 9. Timing & sync
- Every headline word on its spoken onset (word timestamps from `whisper-cli`, aligned to the script; DECISIONS per-video pipeline). Two-word reveals 0.17 s apart are normal, so the one-word fine pass (`styles/story-telling/tools/timing-fine.py`) is useful.
- Stage changes on the first word of the idea's clause; props on the word that names them.
- Reference pace ≈ 2.2 words / s (138 words in 64 s), a clause every ≈ 1.6 s, a stage change every ≈ 3–5 s; chapters ≈ 13–15 s.
- Tail: the end card holds ≈ 1.8 s after the last word ends (pilot: last word 80.8 s, film 82.6 s), confetti still drifting.

## 10. Camera
- **None.** Static frame all film; no push, no pan. Scale changes belong to objects.

## 11. Sound
- Reference: **voice-over only.** No music bed (the pauses are silent, ≤ −63 dB in every band) and no sound effects found (the high-band peaks all sit on sibilants inside speech; nothing on the stamp, the ✗ or the chips). Mastered −14.2 LUFS, LRA 2.2 LU.
- **Our choice (user, 2026-12-14): voice + soft UI SFX, no music.** Quiet pops on props, a slide on notifications and cards, a tick on chips and ✓, a soft scratch on a drawn ✗, a stamp thud; well under the voice (≈ 13–14 dB, as `cozy-toon`). Sounds are picked per video from Soundza after storyboard approval (DECISIONS).
- **The style places the film's own sounds; the video never lists them** (`components/sfx.ts`, `planCues` reads what each scene draws, frame by frame, before the film plays):
  | Role | When (hit) | Pilot sound, gain before `SFX_LEVEL` 0.25 |
  |---|---|---|
  | `pop` (or the Pop's `sfx`: `card`, `chat`, `shimmer`…) | a `Pop` starting, 2 frames after its `at` | pops taking turns 0.35; `card` bright thump 0.45; `chat` chat ping 0.35; `shimmer` glassy shimmer 0.3 |
  | `stamp` | a `Stamp` slamming, 4 frames after `at` | bright thump 0.6 |
  | `check` | a `Tick` drawing | ding 0.3 |
  | `cross` | a `Cross` drawing | dull knock 0.45 |
  | `notice` | a `Notice` sliding in, 3 frames after `at` | chat ping 0.35 |
  | `confetti` | `Confetti` starting (inside its scene) | shimmer 0.3 |
- Only what starts **inside its own scene** sounds: a piece already standing at the cut is silent. **Crossfades are silent** (the reference has no transition sounds). The same role within **0.25 s** plays once (five arches popping 4 frames apart → two or three pops).
- **Story actions** the picture can't tell are listed by the video as `[role, word, seconds after, gain]` (pilot: `STORY` / `CUES` at the bottom of `shots.tsx`): typing = one key per spoken word of the typed question; a phone coming in = one soft air whoosh; things flying = one whoosh as they cross; an AI scan = a quiet shimmer; a tap = a soft click.
- The style owns the rules, the video owns the sounds (`videos/<slug>/sfx/`: files, `manifest.json` with peaks, `SOUNDZA-LICENSE.txt`, `index.ts` = role → sound). A sound is placed by its **peak**. Stems for checks: the video's `variants` `sfx` and `vo` (`film.mix`), rendered with `--codec=wav`.
- Pilot measured: SFX stem −37.4 LUFS against the voice −22.6 (**14.8 dB under**); the loudest effect sits 10.6 dB under the voice's loud passages.
- Master to −14 LUFS / ≤ −1 dBTP (system rule).

## 12. Components
Built (0.2.0-draft):
- `components/MintFilm.tsx`: film = `words` + `heads` (storyboard notation) + `scenes` (`word`, `top`, `back` SVG, `three` 3D, `front` SVG) + `chapters`; cut ≈ 0.17 s before a scene's first word, 6-frame crossfade; the ground never changes; horizontal = stage band left, headline column right (§2); `sound` + `cues` + `mix` (§11).
- `components/Headline.tsx`: `parseHeads` (« / » lines, `**…**` green, `(B)` big; checks every word once, in order), `HeadlineTrack` (fixed layout, 5-frame blur reveal, 4-frame clear), `Chip`.
- `components/sfx.ts`: sound rules (§11): `planCues`, `SFX_LEVEL` 0.25. Components with hooks (`Arch`, `Phone`) are walked, never called, by the planner.
- `components/stage.tsx`: `Ground`, `Arch` (+ `ghost`, `dashed`, `num`), `Avatar` (hair short / side / curly / bald / hijab, beard, glasses, tee or white coat over a scrub colour; smile / worried / open / proud), `Pop`, `Pill`, `Stamp`, `Sparkle` (generic ✨ cluster: three sparkles, never one star), `Tick`, `Cross`, `T`.
- `components/Chair3D.tsx`: `ChairOnPodium` (dental chair from rounded boxes and cylinders, white podium with a mint rim, `dim` → gray); renders need `GL=angle`.
- Built with the pilot: phone (chat, photo grid, booking page, notifications), bubbles, week chips, flying text pages, recommendation card, end card + confetti (`stage.tsx` UI kit; the video-specific pieces live in the pilot's `shots.tsx`). Not built (the pilot did not need them): hair growth, talking mouths.
- Templates and a shot tool come with the pilot, as in `cozy-toon`.

## 13. Pitfalls
- The headline must not run into the stage: with three lines the stack ends at y ≈ 610, so a stage that starts higher (props from y ≈ 600) needs the clause split, not a smaller face. Normal lines never go below ≈ 72 px.
- The reveal blur must stay on the word, not the whole line: blur per word span, or the setup line flickers.
- Hair growth must keep the face the same, or the viewer reads it as a new person.
- Red is for the problem only; a red that marks the product reads as a warning.
- The glow arch must stay behind; at full opacity it competes with the arch frame.

## 14. Open choices
1. ~~**Name.**~~ Settled 2026-12-14 (user): `mint-arch`.
2. ~~**Sound.**~~ Settled 2026-12-14 (user): voice + soft UI SFX, no music (§11).
3. ~~**Hero object.**~~ Settled 2026-12-14 (user): 3D with three.js (§6); pole and clock flat SVG.
4. ~~**Pilot.**~~ Settled 2026-12-14 (user): «ما طلعت بالجواب», the user's script + VO (`videos/2026-12-14-not-in-the-answer/`).
5. ~~**Horizontal layout.**~~ Not in the reference; built in 0.3.0-draft (§2: stage band left, text column right); approved 2026-12-14 (pilot H1 / H5).
6. ~~**Colours from a brand.**~~ Settled 2026-12-15 (release): green is the style default; a brand may replace primary / accent only (§3), never the red.

## 15. Storyboard template
Table, one row per scene (a scene = one stage; a new scene on a new idea, ≈ every 3–6 s):

| # | Time | VO clause | Headline lines (normal / big; key words in green) | Chip | Stage | Props @ word | Transition in | Muted read |
|---|---|---|---|---|---|---|---|---|

Above the table: the **cast** (who the hero is from the script and the voice: hair, beard or hijab, coat or tee, scrub colour; the others), the **hero object** (what stands in the big arch, built in 3D, §6), the **chapters** (2–3 chip labels, or none) and the **ending** (end card or the hero object).
- Headline lines use the notation the engine reads: « / » between lines, `**…**` for green key words, `(B)` for a big line. Every spoken word appears once, in order; check it by diff against the script before showing the table.
- Every prop pops on the word that names it; a phone, a card or a stamp is a prop. Logos stay words: ChatGPT, Gemini, Instagram, WhatsApp are spoken and written, never drawn (✨ cluster, no gradient, no handset).

**How a video is built (no spec tool, as `story-telling` and `cozy-toon`):** the approved table is the contract; the pictures are written by hand in `videos/<slug>/shots.tsx` (started from `templates/shots.tsx`), modelled on the pilot (`videos/2026-12-14-not-in-the-answer/shots.tsx`, shipped in the plugin as `examples/clinic-arch`). `HEADS` = the headline column, `CHAPTERS` = the chips, one `Scene` per row: `id`, first `word`, `top` (where the stage starts), `back` / `three` / `front` drawing with `c.w(i)` (the frame word i is heard) and `Pop … at={c.w(i)}` (give a Pop its sound role with `sfx`, §11). Story sounds go in `STORY` at the bottom of the same file. Every correction goes into the table first, then into `shots.tsx`.
- Keyframe stills: `L=$(node styles/mint-arch/tools/scene-frames.mjs videos/<slug>)` gives each scene's start and end (`01a:8 01b:123 …`); for a key moment use its word's frame + 8 (the pop has settled). Render with `GL=angle` (the 3D chair). After a change to shared components, pixel-diff every approved still against a fresh render (scenes without 3D come out byte-identical; the 3D renders are not bit-exact between runs).
- Horizontal: render every headline once in horizontal before the final (`lineSize` stops on a line under 72 px in the 840 px column), and keep stage pieces above vertical y 1826 (§2).
