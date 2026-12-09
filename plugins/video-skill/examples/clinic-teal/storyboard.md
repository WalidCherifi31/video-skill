# Storyboard v1: Cinematic clinic website in `teal-noir` (style 0.2.0-draft)

- Voice-over: `vo.mp3` (Kuwaiti Arabic, 41.0 s) · script `Script.md` · word track `timing/captions.json` (75 words, 0.10–40.50 s) · vertical 1080×1920, 30 fps, RTL.
- **Grammar** (style.md 0.2.0-draft):
  - Dark charcoal ground with grid and diagonal streaks, one teal accent; one hero object per scene in gray / glass / silver with its key part glowing teal.
  - **Headline** = the scene's key phrase, 1–3 short lines on the reading side (right): **heavy** white (Arabic heavy face TBD in keyframes), *italic* teal, a teal **box** on at most one word. Headline words enter on their own onsets (slide-in with blur from the right).
  - **Caption line:** the whole VO, word-synced, small and low in the frame, the spoken word lit teal (look set in keyframes).
  - **Ghost word:** the scene's key word, huge and faint behind the object.
  - Satellites: 1–3 small teal icons / UI bits per scene, one teal corner bracket.
- **Chapters** (a big graphic transition opens each): hook 01–02 · problem 03–05 · the clinic's site 06–10 · call to action 11–13.
- **Objects:** drawn in code (glass phone, browser pages, UI cards, buttons). Icons8 3D only if a keyframe shows code can't do it; Ouch / Icons8 person art through the halftone filter for scene 10 (to test in keyframes).
- **Brand:** the VO names a demo clinic, «دنتل كلينك». No brand kit for it yet; the system rule is to draw a simple SVG logo in code once (a tooth mark + the name) and save it in `brands/dental-clinic/`. The existing `brands/dental-n/` belongs to another brand and is not used.
- **Sound:** music bed + SFX (sound phase).
- **K** = keyframe for approval (`keyframes/v01/`).
- Tail: the end dive runs ≈ 1.5 s after the last word (film ≈ 42.0 s), TBD in motion.

| # | Start (s) | VO | Headline (lines, right-aligned; role) | Object · action on the word | Ghost | Satellites | In | Muted read | K |
|---|---|---|---|---|---|---|---|---|---|
| 01 | 0.10 | تخيل أول ما المريض يفتح موقع عيادتك، | تخيل *(italic)* / موقع عيادتك *(heavy)* | a glass phone drops in, screen dark; on «يفتح» the screen lights teal and a site frame appears | موقع | cursor tap ring, corner bracket | whip-in (drop from the top) | a phone opens a clinic website | **K1** |
| 02 | 3.57 | يحس إنه قاعد يشوف إعلان سينمائي. | إعلان *(heavy)* / سينمائي *(italic teal)* | the phone screen widens to letterbox bars and a glass-and-silver clapperboard; it claps on «سينمائي» | سينمائي | play button, film perforation strip | slide-through | the site feels like a film | |
| 03 | 6.77 | أغلب مواقع العيادات شكلها واحد: | أغلب مواقع العيادات *(italic)* / شكلها واحد *(heavy)* | three gray glass browser cards fan out side by side; on «واحد» they snap into one stack (all the same) | واحد | three equal-sign chips, corner bracket | **block-mosaic wipe** (chapter) | clinic sites all look the same | |
| 04 | 9.70 | صورة ثابتة وكلام وايد، | صورة ثابتة *(heavy)* / وكلام وايد *(italic)* | one gray browser page: a halftone photo block that does not move (a teal pause mark on «ثابتة»), then gray text lines pile up under it on «وايد» | ثابتة | pause icon | whip (slide out left, in from the right) | a still photo and too much text | |
| 05 | 12.27 | والمريض يسكر الصفحة قبل لا يوصل لزر الحجز. | يسكر الصفحة *(heavy; box on «يسكر»)* / قبل لا يوصل *(italic)* / لزر الحجز *(italic teal)* | the same page; a cursor hits the close ✕ on «يسكر» and the page folds shut; the teal booking button at its bottom dims and drops out of reach on «الحجز» | يسكر | ✕ icon, cursor | slide-through | the patient closes the page before booking | **K2** |
| 06 | 16.84 | في دنتل كلينك، الواجهة تتحرك مع السكرول. | دنتل كلينك *(heavy, box)* / تتحرك مع السكرول *(italic teal)* | a tall glass phone with the clinic's site (logo, hero image, title); on «تتحرك» its layers move apart in depth; on «السكرول» a scroll thumb runs down the side | السكرول | mouse-wheel icon, down chevrons, corner bracket | **teal shape wipe + grid flash** (chapter) | the clinic's site moves as you scroll | **K3** |
| 07 | 20.77 | كل ما ينزل، تتغير الصورة لقطة ورا لقطة، | كل ما ينزل *(italic)* / لقطة ورا لقطة *(heavy · italic · heavy)* | in the phone, glass film frames slide up one by one: a new frame on each «لقطة» (two changes) | لقطة | frame counter chip (01 → 02) | slide-through | scrolling changes the picture shot by shot | |
| 08 | 24.67 | ويطلع عنوانك وأرقام عيادتك | عنوانك *(heavy)* / وأرقام عيادتك *(italic)* | the phone's site; a glass location card (teal pin) pops out on «عنوانك», a phone-number card (teal handset) on «وأرقام» | عنوانك | pin, handset | fly-through (the cards fly past into place) | the address and the numbers appear | |
| 09 | 27.22 | وزر الحجز بالوقت الصح. | زر الحجز *(heavy, box)* / بالوقت الصح *(italic teal)* | a big glowing teal booking button rises in the site; a cursor taps it on «الصح»: ripple + check tile | الحجز | check tile, clock icon | slide-through | the booking button comes at the right moment | **K4** |
| 10 | 29.57 | فخامة تخلي المريض يثق فيك قبل لا يشوفك. | فخامة *(heavy, large)* / يثق فيك *(italic teal)* / قبل لا يشوفك *(italic)* | a halftone patient bust (white sticker outline) on a pale plinth; a glass shield with a teal check lights beside them on «يثق» | فخامة | sparkle, star rating chip | scatter (the site's cards fly apart) | a premium site earns trust before the visit | |
| 11 | 33.62 | تبي عيادتك تطلع چذي؟ | تبي عيادتك *(italic)* / تطلع چذي؟ *(heavy)* | the phone with the cinematic site returns, a teal sphere glowing in it; it turns to face the camera on «چذي» | چذي | question mark, corner bracket | **zoom-through** (dive into the shield's ring) (chapter) | do you want your clinic like this? | |
| 12 | 35.58 | علق بكلمة «سينما»، | علق بكلمة *(italic)* / «سينما» *(heavy, box, large)* | a glass comment bubble; «سينما» types into it and the send arrow lights on «سينما» | سينما | chat icon, keyboard caret | slide-through | comment the word «سينما» | **K5** |
| 13 | 37.51 | أو دز هالفيديو لدكتور تعرفه عنده عيادة. | دز هالفيديو *(heavy)* / لدكتور عنده عيادة *(italic teal)* | a teal paper plane flies from the phone to three small glass clinic cards (tooth marks); it lands on «عيادة»; then the end dive into the teal sphere | دز | share icon, three chips | whip | send this to a doctor with a clinic | |

## Keyframes v01 (vertical approved 2026-12-09)
`keyframes/v01/`: K1 (S01 @99), K2 (S05 @492), K3 (S06 @615), K4 (S09 @879), K5 (S12 @1117) and `contact-sheet.png`, rendered from the real scene code (`film.ts`, `KEYFRAMES`). First pass fixed before showing: objects scaled up (920 px box), caption line moved to y 1560 with balanced chunks, K2 fold softened, K3 header kept above the scrolled content, K5 typed word cleared of the avatar.

Horizontal checks (approved 2026-12-09): `H1.png` (the hook) and `H5.png` (the call to action), `horizontal-sheet.png`.

## Motion draft v01 (2026-12-09, approved)
`drafts/motion-v01-540p.mp4` (540×960, 42.0 s, VO only, mastered −14.0 LUFS / −1.5 dBTP). All 13 scenes with their objects and actions; transitions as in the table; camera push-in; end dive into the teal sphere.
- Transition checks: `drafts/motion-v01-strips-1.png`, `-2.png` (each row −0.3 … +0.8 s around the change).
- Action sync: `drafts/motion-v01-sync-1.png`, `-2.png` (16 actions at −0.1 / 0 / +0.1 / +0.2 / +0.4 s around their word): all land on their word. S04 «ثابتة» (0.1 s in) and S08 «عنوانك» (0.23 s in) wait until 0.3–0.35 s, while the object enters.
- Music and SFX come in the sound phase.

## Sound draft v02 (2026-12-09, approved)
`drafts/sound-v02-540p.mp4` (540×960, 42.0 s, mastered −14.0 LUFS / −1.5 dBTP). User on v01: "remove the music and reduce the sfx volume". No music; the same 50 SFX cues at half the level (−6 dB): SFX stem −36.4 LUFS vs VO −22.3.

## Sound draft v01 (2026-12-09, replaced by v02)
`drafts/sound-v01-540p.mp4` (540×960, 42.0 s, mastered −14.1 LUFS / −1.4 dBTP).
- Bed: "Space Collisions" (Soundza, not AI), from 26.0 s into the track, ducked under the voice; ≈ 10 dB under the VO.
- 50 SFX cues: a whoosh per transition (glitch on the mosaic, big cinematic whoosh on the teal wipe, reverse boom on the zoom), the object actions on their words, a whoosh + impact on the end dive.
- Sync checked on the SFX stem (all within ±50 ms). Shortlist to swap the bed: Simulation Unknown, Techno 7 (both Soundza, not AI).

## Notes for approval
- Headlines use **only words from the VO**; the caption line carries every word.
- Keyframes K1–K5 cover: the hook (K1), the problem with a fold + dimmed button (K2), the chapter after the teal wipe with the brand box (K3), the hero UI moment (K4), the call to action (K5). Horizontal H1 / H5 come after the vertical ones are approved.
- Decided in keyframes (style.md TBD): Arabic heavy + italic faces, caption line look, sizes, Icons8 3D set (only if needed), halftone filter on scene 10.
- **Scene specs** (the contract, style §15) are written with the keyframes, once the type sizes exist.

## Scene specs
The contract (style.md §15, 0.7.0): `node styles/teal-noir/tools/specs.mjs videos/2026-12-09-clinic-cinematic-site` writes `scenes.gen.json`, which `film.ts` loads. Written 2026-12-09 from the approved film (motion v01, sound v02) after the rebuild test; they reproduce it exactly (`REBUILD-REPORT.md` of the rebuild, "Re-run").
```
S01 first 0 · whip · ghost موقع
  head: تخيل / موقع(heavy) عيادتك(heavy)
  object: phoneOpen · enter drop · openAt = يفتح
  sats: sparkle 900,760 size 60

S02 first 7 · slide · ghost سينمائي
  head: إعلان(heavy) / سينمائي
  object: cinemaPhone · enter slide · clapAt = سينمائي
  sats: play 920,600 size 86

S03 first 13 · mosaic · ghost واحد
  head: أغلب مواقع العيادات / شكلها(heavy) واحد(heavy)
  object: sameSites · enter pop · snapAt = واحد
  sats: equals 900,600 size 76

S04 first 18 · whip · ghost ثابتة · bracket none
  head: صورة(heavy) ثابتة(heavy) / وكلام وايد
  object: staticPage · enter drop · pauseAt = 0.35 s, pileAt = وايد

S05 first 22 · slide · ghost يسكر · bracket none
  head: يسكر(heavy, box) الصفحة(heavy) / قبل(white) لا(white) يوصل(white) / لزر الحجز
  object: pageClose · enter pop · dy 60 · closeAt = يسكر, dimAt = الحجز
  sats: close 900,640 size 80 rot -10

S06 first 30 · tealWipe · ghost السكرول
  head: دنتل(heavy, box, show دنتل كلينك) / تتحرك مع السكرول
  object: siteLayers · enter rise · moveAt = تتحرك, scrollAt = السكرول
  sats: wheel 100,700 size 86; chevrons 100,830 size 66

S07 first 37 · slide · ghost لقطة
  head: كل(light) ما(light) ينزل(light) / لقطة(heavy) ورا لقطة(heavy)
  object: shotByShot · enter slide · shot1 = لقطة, shot2 = لقطة#2

S08 first 45 · fly · ghost عنوانك
  head: عنوانك(heavy) / وأرقام عيادتك
  object: contactCards · enter pop · addrAt = 0.3 s, numAt = وأرقام

S09 first 49 · slide · ghost الحجز
  head: وزر(heavy, box, show زر الحجز) / بالوقت الصح
  object: bookButton · enter rise · tapAt = الصح
  sats: clock 900,640 size 86

S10 first 53 · scatter · ghost فخامة · bracket none
  head: فخامة(heavy, k 1.25) / يثق فيك / قبل(white) لا(white) يشوفك(white)
  object: trustBadge · enter pop · dy 60 · trustAt = يثق
  sats: sparkle 960,640 size 56

S11 first 61 · zoom · ghost چذي
  head: تبي عيادتك / تطلع(heavy) چذي(heavy)
  object: phoneSphere · enter pop · faceAt = چذي
  sats: question 900,620 size 86

S12 first 65 · slide · ghost سينما
  head: علق بكلمة / سينما(heavy, box, k 1.2)
  object: commentBubble · enter pop · dy -40 · typeAt = سينما, sendAt = سينما end
  sats: chat 900,640 size 96 rot -8

S13 first 68 · whip · ghost دز
  head: دز(heavy) هالفيديو(heavy) / لدكتور عنده عيادة
  object: shareSend · enter drop · landAt = عيادة
```

