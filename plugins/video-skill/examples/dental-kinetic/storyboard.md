# Storyboard v1: Dental booking in `kinetic-editorial` (style 0.1.0-draft)

- Voice-over: `Voice Over.mp3` (the same as the pictogram pilot), 63.6 s · word track `timing/captions.json` (copied) · vertical 1080×1920, 30 fps.
- **Grammar** (style.md):
  - Every word enters on its onset. Narration is in the italic Naskh serif (Amiri italic); the word that carries the idea is in the heavy face (Lalezar); numbers and brand words are in the wide face (Unbounded / Alexandria).
  - Each scene has one glossy hero object.
- **Grounds:** white for the hook and the offer, light gray for the body. The cut that switches the ground marks a chapter.
- **Objects:** drawn in code (Icons8 not authorized yet). **Music:** decided in the sound phase.
- **K** = keyframe for approval (`keyframes/v01/`).

| # | Start (s) | VO | Ground | Type (role per word) | Object · action on the word | K |
|---|---|---|---|---|---|---|
| 01 | 0.00 | شلون جدول عيادتك يتعبى كل يوم… | white | the whole question in the **indigo title box** (Alexandria, white) | lime sphere pops on the box corner | **K1** |
| 02 | 2.46 | بدون ما تزيد ولا إعلان؟ | white | serif + «إعلان؟» heavy indigo | glossy megaphone, struck on «إعلان» | |
| 03 | 5.03 | بس المريض يحجز… وما يجي. | **gray** (cut) | serif head; «وما» heavy ink, «يجي» heavy red-orange | calendar card: a slot books on «المريض», X on «وما» | **K2** |
| 04 | 7.98 | والكرسي يبقى فاضي على حسابك. | gray | «فاضي» heavy; «على حسابك» wide amber | glossy dental chair, empty, dotted circle | |
| 05 | 10.42 | والحل؟ مو اللي في بالك. | gray | «والحل؟» heavy, the rest serif with a glyph swap on «مو» | four-point stars spin in | |
| 06 | 12.81 | أغلب أصحاب العيادات يزيدون إعلانات… مرضى أكثر. | gray | serif; «إعلانات» heavy | gradient bar chart rising on «يزيدون» | |
| 07 | 16.96 | بس عيادتك مو ناقصها مرضى… | gray | «مرضى» heavy, selection box | row of glossy patient tokens | |
| 08 | 19.73 | ناقصها مريض يتذكر موعده. | gray | serif head; «يتذكر» heavy indigo with glyph swap; «موعده» in a selection box | glossy bell in a dotted circle, rings on «يتذكر» | **K3** |
| 09 | 22.07 | والشي اللي محد يقوله لك؟ | gray | the question returns in the indigo title box (callback to the hook) | lime sphere | |
| 10 | 24.12 | موقع حجوزات لعيادتك، باسمك وشعارك. | gray | «باسمك» «وشعارك» each get a selection box | browser window with the clinic logo | |
| 11 | 27.41 | مريضك يحجز منه موعده بروحه، | gray | «بروحه» heavy | phone, a finger taps a slot | |
| 12 | 29.93 | والموقع يرسل له تذكير على الواتساب قبل الموعد. | gray | «تذكير» heavy; «الواتساب» wide steel blue | phone: the green reminder bubble pops on «تذكير» | **K4** |
| 13 | 33.75 | ولا أحد بالكاونتر يحتاج يتصل. | gray | «يتصل» heavy, struck | desk phone, slashed | |
| 14 | 36.51 | المريض يتذكر، ويجي | gray | «ويجي» heavy | target: the dart lands on «ويجي» | |
| 15 | 39.02 | والأحلى؟ المواعيد الفاضية… | gray | «والأحلى؟» heavy | calendar, the empty slots glow | |
| 16 | 41.95 | أي موعد فاضي يبين بالموقع، | gray | «يبين» heavy | browser, the same slots glow | |
| 17 | 44.48 | ومريض جديد يحجزه بروحه… | gray | «جديد» selection box | a new patient token fills a slot | |
| 18 | 47.08 | حتى بنص الليل. | gray | «بنص الليل» heavy | moon + stars | |
| 19 | 48.68 | جدولك يتعبى، وأنت ما رفعت التلفون. | gray | «يتعبى» heavy | bar chart full; idle phone | |
| 20 | 51.81 | ولآخر السنة… بسبعمية وخمسين دينار، بدال ألف وخمسمية. | **white** (cut) | «750» counts up in the wide amber face with a glow, «دينار» heavy; «1500» struck on «وخمسمية» | two four-point stars in the corners | **K5** |
| 21 | 57.31 | اكتب «مواعيد» بالتعليقات، | white | «مواعيد» heavy indigo in a selection box | comment bubble | |
| 22 | 59.34 | وأرسل لك التفاصيل. | white | «التفاصيل» heavy | paper plane flies to a phone | |
| 23 | 60.92 | شاركه مع أي أحد عنده عيادة. | white | «شاركه» heavy | lime sphere bounces out to three clinic tiles | |

## Transitions (motion phase)
- 01 → 02: zoom-through the title box.
- 02 → 03 and 19 → 20: hard cut with the ground switch.
- Inside a chapter: push (towards the right, the RTL reading start) and swipe up, alternating, never the same kind three times in a row.

## Keyframes v01 (vertical approved 2026-12-08)
`keyframes/v01/`: K1–K5 and `contact-sheet.png`. Each is rendered from the real scene code, 0.25 s before the next scene starts.

Horizontal checks: `H1.png` (the hook) and `H5.png` (the offer), `horizontal-sheet.png`.

## Motion draft v01 (2026-12-08)
`drafts/motion-v01-540p.mp4` (540×960, VO only, mastered −14 LUFS). Transition checks: `drafts/motion-v01-strips-1.png` (zoom 01→02, cut 02→03, push 03→04, swipe 04→05, swipe 08→09), `drafts/motion-v01-strips-2.png` (13→14, 17→18, cut 19→20, 20→21, 22→23); each row shows −0.25 … +0.45 s around the change.
- Changes from v1: scene 09's title box is split into 3 lines (it overflowed). Push / swipe lead 0.22 s, so each new phrase starts on empty ground.
- Action sync: `drafts/motion-v01-sync-check.png`, 10 actions at −0.1 / 0 / +0.2 s around their word (megaphone slash, calendar X, bell, reminder bubble, desk-phone slash, dart, count-up end, 1500 strike, plane, clinic tiles). All land on their word.

## Sound draft v02 (2026-12-08)
`drafts/sound-v02-540p.mp4`: SFX only, no music (user's choice). Mastered −14.1 LUFS, −1.4 dBTP; the pre-master mix is +0.6 LU over the VO alone. Cue check: 86 planned cues, each matched to an onset in the SFX-only render (no silent cue). Known: scene 13 has two marker scribbles 0.3 s apart (slash on the phone, then the strike on «يتصل»).
- Sounds (`sfx/`, Soundza): new for this video: zoom whoosh (Fast Swish Whoosh 1), two short swishes for push / swipe (whoosh swish high big 04 / 05), cartoon pop + Pop 4 (object pops, rotating), Button Tick (count-up), Wood Hit 1 (dart), Keyboard Keystroke (comment). Reused from the pictogram pilot: thud (chapter cuts), bright thump (title box, calendar X), marker scribble (slashes, strikes), soft bell, chat message (reminder bubble), bubble-pop tap, glassy shimmer (logo, glowing slots), rotary ring (desk phone, stops before the slash), space swoosh (bars rise, dart and plane fly), metal ding (count lands, plane arrives), soft UI click (booking, selection boxes).

## Scene specs (§15 template, added 2026-12-08 for style 0.6.0)
Written from the approved pilot `film.ts` so a rebuild needs nothing else. Format: `/` breaks a line; serif is the default and is not written; `(…)` lists role, colour, size factor `k`, box, glitch, strike, count/show. Transition `(set)` = written in the scene; otherwise the auto rule (push / swipe alternating, a ground change cuts). An action is `param = word (+ offset)`.
Tail: last word end + 1.2 s (64.4 s).

```
S01 first 0 · white · start
  title: شلون جدول / عيادتك يتعبى / كل يوم
S02 first 6 · white · zoom (set)
  head: بدون ما تزيد / ولا إعلان؟(heavy, indigo)
  object: megaphone · slashAt = إعلان؟
S03 first 11 · gray · cut
  head: بس المريض يحجز
  foot: وما(heavy) يجي(heavy, redOrange)
  object: calendarNoShow · bookAt = المريض +0.10 s, xAt = وما
S04 first 16 · gray · push
  head: والكرسي يبقى / فاضي(heavy)
  foot: على حسابك(wide, amber, k 0.55)
  object: chair (dotted)
S05 first 21 · gray · swipe
  head: والحل؟(heavy, k 1.1)
  foot: مو(heavy, redOrange, k 0.7, glitch) اللي في بالك
  object: stars
S06 first 26 · gray · push
  head: أغلب أصحاب العيادات / يزيدون إعلانات(heavy, indigo, k 0.8)
  foot: عشان يجيبون / مرضى(heavy, k 0.6) أكثر
  object: barChart · growAt = يزيدون
S07 first 35 · gray · swipe
  head: بس عيادتك / مو ناقصها
  foot: مرضى(heavy, k 0.8, box)
  object: patients
S08 first 40 · gray · push
  head: ناقصها مريض / يتذكر(heavy, indigo, glitch)
  foot: موعده(k 1.15, box)
  object: bell (dotted) · ringAt = يتذكر
S09 first 44 · gray · swipe
  title: والشي اللي / محد يقوله / لك؟
S10 first 49 · gray · push
  head: موقع حجوزات(heavy, indigo, k 0.75) / لعيادتك
  foot: باسمك(box) وشعارك(box)
  object: browserLogo · logoAt = باسمك
S11 first 54 · gray · swipe
  head: مريضك يحجز منه / موعده
  foot: بروحه(heavy, green)
  object: phoneTap · tapAt = بروحه
S12 first 59 · gray · push
  head: والموقع يرسل له / تذكير(heavy, ink)
  foot: على الواتساب(wide, steel, k 0.5) / قبل الموعد
  object: phoneReminder · bubbleAt = تذكير
S13 first 67 · gray · swipe
  head: ولا أحد / بالكاونتر
  foot: يحتاج يتصل(heavy, redOrange, strike +0.30 s)
  object: deskPhone · slashAt = يتصل
S14 first 72 · gray · push
  head: المريض يتذكر
  foot: ويجي(heavy, indigo, k 1.2)
  object: target · hitAt = ويجي
S15 first 75 · gray · swipe
  head: والأحلى؟(heavy)
  foot: المواعيد الفاضية(heavy, violet, k 0.7)
  object: calendarGaps · glowAt = الفاضية
S16 first 78 · gray · push
  head: أي موعد فاضي / يبين(heavy)
  foot: بالموقع
  object: browserSlots · glowAt = يبين
S17 first 83 · gray · swipe
  head: ومريض جديد(box)
  foot: يحجزه(heavy) بروحه
  object: newBooking · fillAt = يحجزه
S18 first 87 · gray · push
  head: حتى
  foot: بنص(heavy) الليل(heavy, indigo)
  object: moon
S19 first 90 · gray · swipe
  head: جدولك يتعبى(heavy, indigo, k 0.8)
  foot: وأنت ما رفعت / التلفون(box)
  object: barChartFull · growAt = يتعبى
S20 first 96 · white · cut · stars · align center
  head: ولآخر السنة
  mid: بسبعمية(wide, amber, k 1.5, count 750, ends on «دينار») / دينار(heavy, k 0.6)
  foot: بدال ألف(wide, k 0.55, show 1500, strike on «وخمسمية» +0.1 s)
S21 first 104 · white · push
  head: اكتب
  foot: «مواعيد»(heavy, indigo, k 0.8, box) / بالتعليقات
  object: comment · typeAt = «مواعيد»
S22 first 107 · white · swipe
  head: وأرسل لك
  foot: التفاصيل(heavy, k 0.8)
  object: planePhone · arriveAt = التفاصيل
S23 first 110 · white · push
  head: شاركه(heavy, k 0.8) / مع أي أحد
  foot: عنده عيادة(heavy, indigo, k 0.8)
  object: share · shareAt = مع +0.05 s, clinicsAt = عيادة
```
