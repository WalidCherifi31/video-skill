---
name: story-telling
version: 0.3.0
status: approved (2026-12-13): look, pilot storyboard, keyframes (both formats), motion, sound and finals approved by the user; no second test (user's choice)
render_gl: angle                 # 3D (three.js): every render passes --gl=angle (stills: GL=angle)
orientations: [vertical, horizontal]
text_directions: [rtl]           # the reference and the look test are Arabic; LTR not checked yet
source_reference: user's reference reel (Instagram, 57.2 s, 576×1024, 30 fps, Arabic VO, no music bed, −14.2 LUFS); frame sheets in references/
---

# Story Telling

> Draft written from the analysis of the user's reference reel (2026-12-12). The reel is not stored in the style: a study copy sits in `videos/_refs/story-telling/` (git-ignored, never shipped). `references/` holds frame sheets for study only: `frames-1s.jpg` (one frame a second), `hero-frames.jpg`, `cuts-1/2/3.jpg` (0.1 s strips around all 15 cuts), `flash-frames.jpg` (every frame of 5 cuts), `camera-start-end.jpg` (first and last frame of each shot), `caption-pop.jpg`, `label-badge-pop.jpg`, `arrow-draw.jpg` (every frame), `outline-crop.jpg`, `font-compare.jpg`.
> We adopt the **style** (a sliced-open cartoon world, the problem → fix chain, one-word captions, labels, verdicts and arrows), never the reel's script, its story (a pool hideout), its hero's outfit, or the creator's name written on the walls (a watermark: **not adopted**).
> **Where we are:** eight pilot shots are built from storyboard v2 (keyframes v06, approved), two of them with a horizontal layout; the other 19 have only a camera.
> Pixel values are measured on a 576 px wide, compressed file and scaled × 1.875 to 1080: read every one as ≈. Colours are ≈ for the same reason. Sections marked **TBD** are decided during the pilot.

## Changelog
- 0.3.0 (2026-12-13): **approved** (user: "don't make a second test, finish the style as it is"). `templates/film.ts` + `templates/shots.tsx` for new videos; §15: how a video is built without a spec tool; §14 settled from the pilot. Shipped in plugin video-skill 0.4.0.
- 0.2.7-draft (2026-12-13): sound draft v02 **approved** (user). Horizontal shots without a `wide` framing are boxed (§2). Pilot finals rendered at 1080p, both formats, **approved** (user).
- 0.2.6-draft (2026-12-13): motion draft v01 **approved** (user). Sound (§11): `components/sfx.ts`, grammar sounds (flash, label, ✓ / ✗, ? !) placed by reading the marks, story actions per video; pilot sound draft v02 **waiting on approval**.
- 0.2.5-draft (2026-12-12): horizontal keyframes h02 **approved** (user). All 27 pilot shots built; motion draft v01 **waiting on approval**. People blink, breathe and talk with the voice (§7); new props: phone bubbles, hands, bell, card reader, files, small clinics, patient lying in the chair (`screens.tsx`). §9: a word never starts in the silence before its sound (`timing-fine.py`).
- 0.2.4-draft (2026-12-12): vertical keyframes v06 **approved** (user). Horizontal layout (§2; `wide` framings, `land` flag in `StoryFilm.tsx`), keyframes h02 **waiting on approval**. Grass lowered 2.5 cm: it shone through the ground floors.
- 0.2.3-draft (2026-12-12): storyboard v2 **approved** (user). Foreground people (`front`, §10), hand targets, phones, day tile, envelopes, comment box (`screens.tsx`). Pilot keyframes v06 (8 shots, start + end) **waiting on approval**.
- 0.2.2-draft (2026-12-12): pilot keyframes v04 **sent back** by the user (pictures did not follow the voice-over). §5b: voice first, underground optional, labels only from the shot's own words. Storyboard v2 without pipes, coins or machine waiting on approval.
- 0.2.1-draft (2026-12-12): film engine (`StoryFilm.tsx`) and story props (`props.tsx`, `tex.ts`); pilot vertical keyframes K1–K5 rendered, **waiting on approval**. §10 framing rule for wide shots, §13 four new pitfalls.
- 0.2.0-draft (2026-12-12): pilot storyboard v1 **approved** (user: "Approve as proposed"). §5b widened: a beat opens on the script's own clause opener, and a question → answer → twist → offer chain counts too; ✗ / ✓ may mean lost / saved. §5: caption pairs.
- 0.1.1-draft (2026-12-12): fine word timing is part of the style (§9, `styles/story-telling/tools/timing-fine.py`), because one-word captions show every timing error. Pilot chosen by the user: «The empty chair» (`videos/2026-12-12-empty-chair/`), their own script and voice-over; storyboard v1 waiting on approval.
- 0.1.0-draft (2026-12-12): created from the reference analysis. Story engine (problem → fix chain, cut on the connective), cutaway cartoon 3D with ink outlines, one-word captions, label pills, verdict badges, drawn arrows, flash cuts. Look proven in our engine (`components/World.tsx`, `overlay.tsx`, `Spike.tsx`; clip `videos/_checks/story-telling-spike/look-test-540p.mp4`). Face picked by comparison: Cairo. No film engine yet. **Look approved by the user** (2026-12-12), including the red hero colour.

## 1. Identity
- **A "what if" story told as a chain of problems and fixes.** Every fix works, then creates the next problem. The viewer stays to see how the next one is solved. This chain is the style; the drawing serves it (§5b).
- **One world, sliced open.** The ground is cut like a cake: street, building and people above; soil, rooms, pipes and tanks below, all in one frame. The viewer sees what the people in the story cannot see.
- **The world is never reset.** Everything added (a room, a pipe, furniture) stays to the end, so the last wide frame holds the whole story.
- **Cartoon 3D.** Smooth rounded forms, soft daylight, soft shadows, a thin dark **ink outline** round every solid. It reads as a drawn cartoon, but the camera really moves: side walls and floors shift in perspective.
- **Calm, deadpan figures.** Ball head, hair cap, big white eyes, button nose, small mouth, barrel torso, tube limbs. They stand, walk, point, bend. The comedy is in the situation.
- **Explainer marks on top:** yellow label pills on the thing being named, ✓ / ✗ verdicts, arrows that draw themselves, a small meter or timer.
- **What it is not:**
  - not `lowpoly-diorama`: that one is faceted, outline-free, at night, with a flying camera and phrase captions in a top band. This one is smooth, outlined, in daylight, always seen **from the side through the cut**, with one word at a time below the middle;
  - not `pictogram-motion` (flat symbols on a plain ground), `kinetic-editorial` (type is the picture) or `teal-noir` (dark product shots);
  - not realistic 3D; no AI-generated images (DECISIONS.md #7).

## 2. Formats
| | Vertical 1080×1920 (reference) | Horizontal 1920×1080 |
|---|---|---|
| World frame | full bleed; **ground line between y ≈ 260 and 1010** (higher when the story is underground); the cut fills the rest | full bleed; same world, own framing per shot (`wide`). People close to the lens stand **to one side** (head centre x ≈ 480 or 1480, y ≈ 480–560, 1 m ≈ 640 px), the place they talk about fills the rest |
| Caption word | centred x 540, **y ≈ 1408 (73 %)**, fixed all film | centred x 960, **y ≈ 905**, 68 px; keep faces out of x 780–1140, y 850–960 |
| Labels | on their object, kept inside x 90–990, y 150–1250 | on their object, kept inside x 100–1820, y 100–800 |
| Verdict badge | Ø ≈ 124 px, near the label or the subject, upper half | TBD |
| Meter / timer | upper corner area, ≈ 60 × 165 px (meter), Ø ≈ 150 px (timer) | TBD |
- The bottom ≈ 20 % stays plain soil: the app's own buttons and text cover it.
- The caption never moves; the world is framed around it. Faces and the story's action stay above y ≈ 1300.
- Frame rate 30 fps (reference and system).
- **A horizontal shot without its own framing is boxed** (`BOX` = 0.62 in `StoryFilm.tsx`): the approved vertical composition, scaled into the middle of the frame (top and bottom 4 % cropped), the world carrying on to both sides. People, marks and `px` keep their vertical pixels, so a film is complete in both formats as soon as its vertical shots are; write `wide` + `land` positions only where a shot is worth its own landscape layout (pilot: 01 and 27). Side effect: something that enters from off the vertical frame's edge is already visible in the horizontal one.

## 3. Colour
| Role | Colour (≈) | Replaceable? | Where |
|---|---|---|---|
| ink | `#2B1C10` world, `#1F140B` overlay | locked | outlines, label text and borders |
| sky | `#B4C8D6` → `#DDE6EA` | locked | behind the building |
| soil | `#96633A`, patches `#7C4F2C` / `#B27A48`, pebbles `#B9AE98`, roots `#6A4020` | locked | the cut face |
| concrete | cut `#A6A189`, inner walls `#B4AD97`, floor `#8492A0` | locked | rooms, tanks |
| building | walls `#EBDCB9`, trim `#CDB98E`, wood `#93582C`, glass `#86BBCB` | walls **brand-replaceable** (light tints only) | above ground |
| greens | grass `#79B04A`, bushes `#4E9E3A` | locked | street level |
| **hero colour** | `#E4574C` (chosen on purpose: the reel's hero wears orange `#FE9746`) | **brand-replaceable** | the hero's top and one or two objects the hero owns; nobody else wears it |
| other characters | one shared uniform colour per group (the reel: olive `#606939`) | locked per film | the antagonists / the crowd |
| machine / new device | red `#D23D29`, yellow pipe `#E8B034` | locked | the object a fix adds |
| **label** | `#F9D839` with ink text | **brand-replaceable** if light enough (guard below) | names of things |
| ✓ / ✗ | `#3DBD58` / `#D8392E` on white | locked | verdicts |
- **Arrow colours mean what flows:** yellow = look here, blue `#3E7FE0` = water or anything that moves along, orange `#EE7A3A` = heat or danger, pale blue `#D3ECF8` = air.
- **White pill** = a number, a time or a plain part name; **pale blue pill** `#CFE6F7` = a "cold" or neutral reading.
- **Contrast guard:** ink on a label ≥ 7:1, else the label falls back to `#F9D839`. A hero colour within ΔE 25 of soil, concrete or the walls falls back to `#E4574C`.

## 4. Typography
- **One face: Cairo** (OFL, bundled in `assets/fonts/`). The reel's captions match Cairo's heavy weights: same letter shapes and square dots (`references/font-compare.jpg`). Weight **900** for the caption word, **800** for labels.
- Caption word: 74 px, white, ink outline ≈ 7 px outside the letter (14 px stroke behind the fill, **round joins**), soft shadow 0 5 px 3 px at 35 %.
- Label: 46 px ink on the pill, 5 px ink border, full radius. A big closing label ≈ 60 px.
- Arabic digits in labels for an Arabic film («٣٠ ث»).
- A caption word wider than 860 px scales down to fit.

## 5. Captions
- **One spoken word at a time**, the whole VO (meets DECISIONS.md: full, word-synced captions).
- The word **swaps hard** on its onset: no fade, no overlap with the old one. It lands at **1.11 × and settles to 1 × in 5 frames** (ease out; measured on three words).
- It stays until the next word, also through pauses.
- **Pairs** (user, 2026-12-12): a word spoken in under 0.16 s (5 frames) is too short to read alone, so it shares the screen with the next word («ما نسيت»).
- White only. No coloured words: colour belongs to the labels. Punctuation is not shown.
- **At a beat cut the first word comes early:** the cut sits in the pause before the voice (§9), and the reel shows the new connective 1–2 frames after the cut, ≈ 0.1–0.2 s before it is heard. We do the same: the first word of a beat appears 1 frame after its cut; every other word is on its onset. No old word hangs over a new shot.

## 5b. Scene design: the problem → fix chain
- **Voice first (user, 2026-12-12).** In every shot the biggest thing in the frame is what the voice is saying, on the word that says it. A metaphor the script does not speak (money in pipes, a robot for "it replies") never leads a shot; do not add one without asking.
- **The underground is optional.** Rooms, pipes and tanks below the street appear only when the script talks about them. Otherwise the buildings are cut open and the soil is just the ground under the street.
- **Labels use only words spoken in that shot.** A character who returns gets a new pose and expression each time.
**The rule (from all 16 shots of the reel):** one clause = one beat = one shot, and **each of the 15 cuts lands on the connective that opens the clause**. 13 of the 15 sit within 0.12 s of Whisper's raw onset for it, the other two 0.14 and 0.17 s off (how the cut sits against the heard voice: §9).

| Beat | Opens with | The picture does | Verdict |
|---|---|---|---|
| **premise** | «إذا…» (if…) | wide shot, the world before anything is built; the hero's first idea | none |
| **problem** | «لكن…» (but…) | shows why the last fix fails: the limit, the danger, who notices | ✗ on the word that fails |
| **fix** | «فـ…» (so you…) | a new thing is **added to the world** on its noun, with a label | ✓ when the fix is proven |
| **how it works** | «و…» (and…) | the mechanism runs: arrow, level rising, timer | none, or ✓ |
| **reveal** | «وذاك…» (and that…) | something seen from the start turns out to matter | `!` |
| **comfort** | «أضف…» (add…) | small extras drop in | none |
| **button** | a light last line | back to the wide frame, everything built, one small joke | a big closing label |

- **Shape of a film (≈ 57 s, 126 words):** premise, then **4–6 problem / fix rounds**, then reveal, comfort, button. The reel: 16 shots, 2.0–6.4 s each, 3.6 s on average.
- **Plant and pay off.** The object of the reveal is in frame from the first shot, unlabelled.
- Not every problem gets a ✗ (4 of the reel's 5 «لكن» shots do) and not every fix a ✓. **Our rule:** a verdict only when the clause itself says it fails or works; at most one per shot.
- **One new object per fix.** If a clause adds two, they arrive on their two nouns.
- **Labels:** 1–2 words, the noun as spoken, on the noun's onset; at most 2 on screen; gone at the cut.
- **The closing wide shot repeats the opening framing**, so the film loops cleanly. For a brand film the offer sits here as the big closing label; a separate end card is open (§14).
- **Two chain shapes are allowed** (user, 2026-12-12):
  1. **problem → fix** (the reel): «إذا … لكن … فـ … لكن … فـ …»;
  2. **question → answer → twist → offer** (the pilot): why did it happen → the true reason → what others do → what is real → the offer. ✗ / ✓ then mean **lost / saved**.
- A beat opens on **the script's own clause opener**, whatever the dialect uses: لكن، بس، فـ، وـ، أما، وترى، أدري…
- A voice-over with neither shape (a plain list of features, for example) does not suit this style: say so and offer a rewrite before the storyboard.

## 6. Objects / visual vocabulary
- **World kit** (code only, `World.tsx`): `Ground` (the drawn soil face with pebbles and roots, grass behind), `CutRoom` (a concrete box opened towards us, lamp in the ceiling), `Shop` (two-storey building), `Person`, `Crate`, `Window`; primitives `Box` (rounded), `Ball`, `Limb`, `Solid` (any geometry + outline).
- Every solid gets an outline; the cut faces do not (they are drawings already).
- Textures are drawn in code on a canvas: soil, concrete. No photos, no image files.
- **Marks** (`overlay.tsx`): `Tag` (pill), `Badge` (✓ / ✗), `Arrow` (curved, draws on). To build when a script needs them: `?` / `!` glyphs, countdown ring, level meter, inset screen (a device view, dark frame).
- **State changes are physical:** a level rises, a lid turns, an object drops in, a meter drains green → red.
- Icons8 is not used: its sets do not match the outline look.
- New subjects are modelled from the same primitives; if a subject cannot be built that way, ask the user for it.

## 7. Motion
| What | How (frames at 30 fps) |
|---|---|
| caption word | 1.11 → 1 in 5 |
| label | fades in and grows 0.92 → 1 in 6, on the noun's onset; fades out in 3 before a plain cut, or goes with the flash |
| ✓ / ✗ | 0.2 → 1.06 → 1 in 5; after its word, held to the cut |
| arrow | draws from tail to head in 10–12, the head leads, then holds |
| new room or device | grows from its centre in 7 with a small overshoot |
| furniture, small objects | drop in from above in 6, one after another |
| people | always alive: slight sway, head turns, a walk cycle when they enter; one gesture per shot |
- An action starts **on the word that names it** (± 1 frame), never before it.
- **Talking:** the narrator's mouth opens only while a word is being spoken (`mouth` on `Person`, driven by the word track); it closes in every pause. People blink every ≈ 2.6 s. Someone who is not the one speaking in the picture keeps a closed mouth.
- **Nothing arrives before its word:** an object named later in the line waits off-screen; the thing being said holds the centre, then steps aside for the next one (pilot shot 22: payment → day → website).
- Idle motion never stops the read: no bounce, no loop faster than ≈ 2 s.

## 8. Transitions: flash cut
- **Every beat change is a straight cut with a soft white flash:** the new shot's first frame carries ≈ 27 % white, then ≈ 19, 11, 3 %: **gone by the 4th–5th frame**. The old shot does not dissolve; there is no blend (measured frame by frame on all 15 cuts).
- **Plain cut (no flash, no sound)** on 2 of 15: into the pay-off of the reveal, and into the closing wide shot. Our rule: plain cut when the new shot **completes** the last sentence; flash when it opens a new problem or fix.
- No wipes, zoom blurs, morphs or dissolves.
- Both sides of a cut show the same world from a clearly different framing (distance or position).

## 9. Timing & sync
- **Word timing needs the fine pass:** `tools/timing.sh <video> <lang>`, then `python3 styles/story-telling/tools/timing-fine.py <video> <lang>` (letter-level alignment, clause starts on the end of the pause). With the coarse track alone, 40 of the pilot's 163 words showed for under 0.15 s and some sat 0.5 s early.
- **The cut falls in the pause, 3–7 frames (≈ 0.1–0.25 s) before the connective is heard**: the last clause has ended, the flash and its whoosh fill the gap, then the voice enters on the new picture (measured on the voice level round all 15 cuts; Whisper's raw onsets read early and sit on the cut itself). Default: 5 frames before the **refined** onset (`tools/refine_onsets.py`), never before the last word has ended, never mid-clause.
- A word whose time lands in the short silence (0.05–0.2 s) before its sound is moved to the sound (last step of `timing-fine.py`).
- If the voice-over leaves no pause there, cut on the onset itself.
- Minimum shot 2.0 s. A clause longer than ≈ 6.5 s is split at its next «و».
- Pace of the reel: 2.2 words / s with ≈ 0.2–0.3 s of air at each cut; the pause is where the flash and its whoosh sit.
- The first word starts within 0.15 s of the first frame. The film ends ≈ 0.3–0.5 s after the last word, so it loops.

## 10. Camera
- **Side view through the cut, always.** Perspective with a long lens (look test: fov 30°, 18–21 m away), camera near ground height. No orbit, no flight through the world.
- **One slow move per shot, never still:** a push-in (≈ 5–20 % closer), a tilt down into the ground, or a sideways pan along a pipe. Ease in and out over the whole shot.
- The opening has the biggest move: from the street down to the cut.
- Framings: **wide** (building + ground), **cut** (ground line high, rooms in the middle), **room** (the room fills the width), **detail** (one device).
- **Fill the top four fifths:** in a wide shot the ground line sits at ≈ y 1120–1200, so buildings and the first rooms below use the frame and only the bottom ≈ 20 % is plain soil. Rooms sit 0.5–3.1 m deep; anything that must be read (a machine's face, a pile) stays clear of the caption band y 1365–1450.
- **Who is speaking stands close to the lens** (pilot v2): a person waist up in the lower half (head centre ≈ y 1000–1130, 1 m ≈ 800 px; a face shot ≈ 1230 px), the street behind in the upper half, the caption across the chest. `front(x, y, s)` in `StoryFilm.tsx` gives the place. They do not scale with the camera move.
- Labels and arrows follow their world point every frame but keep their screen size (`projector` in `overlay.tsx`).

## 11. Sound
- Reference (measured): **voice with no music bed.** Pauses outside the cuts fall to −50 … −60 dB. Every flash cut carries a **very quiet low whoosh** (≈ −41 dB, 0.2–0.3 s, ≈ 20 dB under the voice); the two plain cuts have none. Sounds on labels and verdicts **could not be confirmed**: the voice covers those moments.
- Starting rule, as in the other styles: **no music, SFX only**, sounds picked per video from Soundza (DECISIONS.md), `SFX_LEVEL` 0.25.
- The style owns the rules (`components/sfx.ts`), the video owns the sounds (`videos/<slug>/sfx/`: files, `manifest.json` with peaks from `tools/sfx_peaks.py`, `SOUNDZA-LICENSE.txt`, `index.ts` = the role → sound book). Files from an earlier approved kit may be reused (`from_kit`).
- **Grammar roles: placed by the style, never listed by hand** (`planCues` reads each shot's `marks` frame by frame and finds every `Tag`, `Badge`, `Glyph` and the frame it pops):
  | Role | When (hit) | Pilot sound, gain before `SFX_LEVEL` |
  |---|---|---|
  | `cut.flash` | the cut frame (whitest); plain cuts silent | soft low whoosh, 0.45 |
  | `label` | the label's 2nd frame | bright soft thump, 0.3 |
  | `badge.ok` / `badge.no` | the badge's 2nd frame | metal ding 0.45 / dull knock 0.5 |
  | `glyph` (? !) | its 2nd frame | two pops taking turns, 0.3 |
- **Story actions:** the video lists `[role, word, seconds after]` (pilot: `ACTIONS` in `shots.tsx`), each where the picture acts: on its word, or where a fall lands (a stack: word + fall time; a stage set: on its dust puff). A ringing phone = three buzzes 0.45 s apart; a clock that runs = ticks 0.22–0.25 s apart; typing = 3–4 keys.
- A sound is placed by its **peak** (the file starts at hit − peak). A role may hold a list: its sounds take turns.
- Sound stems for checks: the video's `variants` `sfx` (effects alone) and `vo` (voice alone), rendered with `--codec=wav`.
- Master −14 LUFS, ≤ −1 dBTP (`tools/master.py`).

## 12. Components
- `index.tsx`: engine entry (`defineStyle`). `mode` = `film` (default), `spike` or `fonts`.
- `components/StoryFilm.tsx`: the film engine. A film gives `words` (timing/captions.json), `shots` (id, first word, cut, two framings, marks) and `world(t, at, shot)`: **one persistent world** drawn from time, not one scene per shot. Cuts land 5 frames before the first word (`cutFrames`), captions pair up short words (`captionTrack`). Framing = centre point + width in metres.
- `components/props.tsx`: sliced buildings (`Dollhouse`), dental chair, reception, week board and cards, website board (`SiteBoard`, `drawSite`), wall clock, sign, office desk, pipes, coins, the machine (the last three unused since voice first), message and video cards, stage brace, dust puff. `components/tex.ts`: drawn text and UI textures.
- `components/World.tsx`: the world kit and palette (§3, §6), outline shader, drawn textures, `Daylight`.
- `components/screens.tsx`: things people hold or read: `Phone` + `drawChat`, `PhoneBack`, `DayTile` (flips from one day to another), `Envelope`, `CommentBox`, `BubbleCard` (a message landing on a phone), `Grip` / `Tap` (hand holding / finger tapping a phone), `drawCall`, `Bell`, `FileStack`, `Reader` + `BankCard`, `MiniClinic`, `InChair` (a patient lying in the chair). `Person` takes hand targets (`handL` / `handR`), `gaze` and `shrug`.
- `components/overlay.tsx`: `WordCaption`, `Tag`, `Badge`, `Arrow`, `Flash`, `Glyph` (? / !), `TimeRing`, `projector` (world point → screen).
- `components/sfx.ts`: sound rules (§11): `planCues`, `SFX_LEVEL`.
- `components/fonts.ts`: Cairo 800 / 900; the film waits for them.
- `templates/film.ts`, `templates/shots.tsx`: a new video's starting files (`tools/new-video.mjs` copies both).
- `tools/timing-fine.py <videoDir> <lang>`: fine word timing (§9).
- `components/Spike.tsx`, `components/FontTest.tsx`: look test and font comparison (`videos/_checks/story-telling-spike/`, compositions `StorySpike-vertical`, `StorySpike-fonts`).
- Rendering: `--gl=angle` (stills: `GL=angle node tools/render-keyframes.mjs …`). Uses the 3D packages already shipped for `lowpoly-diorama`.

## 13. Pitfalls
- The outline is a shader on a back-face hull. `#include` lines in a three.js shader need their own line, or the shader fails and the outline disappears.
- Hard-edged boxes split their outline at the corners: the hull must use averaged normals (`hullOf`).
- CSS text stroke leaves spikes on Arabic letters: the caption is SVG text with round joins.
- A font family name with a space and a number («Changa 700») silently falls back to a system face: use names without spaces.
- The transition looks like a dissolve at 0.1 s steps; frame by frame it is a cut + flash. Check at 1-frame steps.
- Keep the room lamp weak (≤ 2.2) or it turns the face yellow.
- Things inside a cut-open pipe must sit in front of its inner face, or they show as half coins.
- Flattened painted sets need ≥ 0.1 depth left: thinner, and the boards on their walls flicker through.
- Rooms behind a removed front are in shade: give back walls a little own light (`e` 0.34) or they go brown.
- Day names and other drawn text are fitted to their column, never set to a fixed size.
- Arrow ends are world points: check they stay inside the frame on the last frame of the push-in.

## 14. Open choices
1. ~~**Pilot:** which brand and which script.~~ Settled 2026-12-12: the user's own script «The empty chair» (a dental clinic offer; no brand named).
2. **End of a film:** the pilot ends on its call to action acted out in a close shot (a friend gets the video), no end card. A separate end card stays open for a brand that asks for one.
3. ~~**Caption over the subject.**~~ Settled by the pilot: people close to the lens wear the caption across the chest (§10).
4. ~~**Sound.**~~ Settled 2026-12-13: SFX only, no music (§11).
5. ~~Horizontal layout (§2).~~ Settled 2026-12-13: own framings where worth it, the rest boxed.
6. **Not tested:** a second script (the style was approved on its pilot alone), LTR text.

## 15. Storyboard template
Table, one row per beat:

| # | Time | VO clause | Beat | Opens with | What is added or changes (stays in the world) | Framing + move | Label @ word | Verdict @ word | Cut in | Muted read |
|---|---|---|---|---|---|---|---|---|---|---|

Above the table, the **world plan**: a list of everything that will exist by the last shot, where it sits (metres; ground y = 0, cut z = 0), and the beat that adds it; plus the planted object and its reveal beat.

**Scene spec** (the contract, one block per beat; draft grammar, fixed when the film engine is built). Word references are `word#n` (n-th occurrence):
```json
{
  "id": "S03", "beat": "fix", "from": "فتحفر#1", "cut": "flash",
  "camera": {"framing": "cut", "move": "push", "look": [0, -1.5]},
  "add": [{"object": "room", "id": "store", "at": "مخزن#1"}],
  "people": [{"who": "hero", "place": "store", "pose": "point"}],
  "labels": [{"text": "مخزن", "on": "store", "at": "مخزن#1", "tone": "yellow"}],
  "arrows": [{"from": "door", "to": "store", "color": "yellow", "at": "تحته#1"}],
  "verdict": {"kind": "ok", "at": "تحته#1"}
}
```

**How a video is built (no spec tool, unlike lowpoly-diorama).** The JSON block above is a thinking aid; the approved **storyboard table** is the contract, and the film is written by hand, modelled on the worked example (pilot `videos/2026-12-12-empty-chair/`, shipped as `_example-clinic-story`):
1. `timing/captions.json` from `tools/timing.sh` + `tools/timing-fine.py` (§9). Words are referred to by index (`at(56)`).
2. `shots.tsx` (from `templates/shots.tsx`):
   - `world(t, at, shot, front, land)`: the one persistent world. Buildings and rooms are components that take the shot number `n` and change only what the storyboard says changes (the pilot's `YourClinic`, `OtherClinic`, the falling `StageSet`s).
   - `Foreground`: per shot, what stands close to the lens (`Near` = a person placed with `front(x, y, px-per-metre)`, alive: sway, breath, blink, mouth moving with the voice) and the objects the voice names, each moving with `ramp(t, at(word), duration)` from its word.
   - `SHOTS`: one entry per beat: `id`, first `word`, `cut` (`plain` only by §8), `cam` (two framings: start, end), optional `wide` (own horizontal framings; otherwise boxed, §2), `marks` (`Tag`, `Badge`, `Glyph` in vertical pixels, `from: c.at(word)`).
   - `ACTIONS`: the story sounds `[role, word, seconds after]` (§11).
3. Keyframes: start and end still of each key shot (`GL=angle node tools/render-keyframes.mjs <Comp>-vertical <dir> name:frame …`), then every shot before the motion draft.

