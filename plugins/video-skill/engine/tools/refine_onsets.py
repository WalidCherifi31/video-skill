#!/usr/bin/env python3
"""Correct Whisper word onsets with ffmpeg silence detection.

Whisper often starts a word that follows a pause too early (inside the pause).
If a detected silence covers a word's start, the word really starts when the silence ends.
Usage: refine_onsets.py <audio> <words.json> <out.json> [noise_db=-35] [min_silence=0.25]
"""
import json
import re
import subprocess
import sys


def silences(audio, noise, dur):
    out = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", audio, "-af", f"silencedetect=noise={noise}dB:d={dur}", "-f", "null", "-"],
        capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return list(zip(starts, ends))


def main(audio, words_path, out_path, noise="-35", dur="0.25"):
    data = json.load(open(words_path, encoding="utf-8"))
    words = data["words"]
    sil = silences(audio, noise, dur)
    moved = 0
    for i, w in enumerate(words):
        for s0, s1 in sil:
            # silence covers the word's start and ends before the word does
            if s0 <= w["start"] + 0.05 and w["start"] < s1 < w["end"] + 0.15:
                w["start_whisper"] = w["start"]
                w["start"] = round(s1, 3)
                if i > 0:
                    words[i - 1]["end"] = min(words[i - 1]["end"], round(s0, 3))
                moved += 1
                break
            # silence sits inside the previous word's tail: trim that word's end
            if i > 0 and words[i - 1]["start"] < s0 < words[i - 1]["end"] and s1 >= w["start"] - 0.05:
                words[i - 1]["end"] = round(s0, 3)
    data["words"] = words
    data["silences"] = sil
    data["onsets_moved"] = moved
    json.dump(data, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"silences={len(sil)} onsets_moved={moved}")
    for i, w in enumerate(words):
        if "start_whisper" in w:
            print(f"  [{i}] {w['word']}: {w['start_whisper']:.2f} → {w['start']:.2f}")


if __name__ == "__main__":
    main(*sys.argv[1:])
