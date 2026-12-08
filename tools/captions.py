#!/usr/bin/env python3
"""Build the caption word track from refined word timings.

Input : timing/words_refined.json (script words + Whisper timing + silences)
Output: timing/captions.json  {"words": [{"i", "text", "t", "end", "line"}]}

Sanitising (Whisper word timings are noisy):
 1. a word that starts inside a detected silence really starts when the silence ends;
 2. a very short word (< 0.12 s) right before a silence was said after it: move it to
    the silence end (typical for a sentence-opening «بس» or «اكتب»);
 3. a pause within the first moments of a long word means the word starts after it;
 4. onsets strictly increase (≥ 0.1 s apart); each word ends where the next begins.
Display text drops the tashkeel (diacritics) that the script carries for the TTS voice.

usage: python3 tools/captions.py <words_refined.json> <captions.json>
"""
import json, re, sys

DIACRITICS = re.compile('[ً-ْٰـ]')


def main(src, dst):
    d = json.load(open(src, encoding='utf-8'))
    words, sil = d['words'], d['silences']
    starts = []
    for w in words:
        t = w['start']
        for s0, s1 in sil:
            if s0 < t < s1 - 0.02:
                t = s1
            elif (w['end'] - w['start']) < 0.12 and abs(w['end'] - s0) < 0.06 and t <= s0:
                t = s1
            elif t <= s0 and s0 - t < 0.15 and s1 < t + (w['end'] - w['start']) * 0.6:
                t = s1  # a pause right after the onset: the word really starts after it
        starts.append(t)
    for i in range(1, len(starts)):
        starts[i] = max(starts[i], starts[i - 1] + 0.1)
    out = []
    for i, w in enumerate(words):
        end = starts[i + 1] if i + 1 < len(words) else max(w['end'], starts[i] + 0.4)
        # a word never stays lit across a pause: end at the silence start when one follows
        for s0, s1 in sil:
            if starts[i] < s0 < end:
                end = s0
                break
        out.append({'i': i, 'text': DIACRITICS.sub('', w['word']), 't': round(starts[i], 3), 'end': round(end, 3), 'line': w.get('line')})
    json.dump({'words': out}, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for w in out:
        print(f"{w['i']:3d} {w['t']:6.2f} {w['end']:6.2f}  {w['text']}")


if __name__ == '__main__':
    main(*sys.argv[1:])
