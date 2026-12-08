#!/usr/bin/env python3
"""Align script words to whisper-cli word timings.

The script is the source of truth for the words; Whisper only gives timing.
Usage: align.py <script.md> <whisper.json> <out.json>
whisper.json comes from: whisper-cli -l ar -ml 1 -sow -ojf ...
(-ml 1 + -sow makes every segment a single word with ms offsets).
"""
import json
import re
import sys
from difflib import SequenceMatcher

TASHKEEL = re.compile(r"[ؐ-ًؚ-ٰٟۖ-ۭـ]")
PUNCT = re.compile(r"[^\w؀-ۿ]+")


def norm(w: str) -> str:
    w = TASHKEEL.sub("", w)
    w = re.sub("[إأآٱ]", "ا", w)
    w = w.replace("ى", "ي").replace("ة", "ه").replace("ؤ", "و").replace("ئ", "ي")
    w = PUNCT.sub("", w)
    return w.lower()


def script_words(path):
    words = []
    for li, line in enumerate(open(path, encoding="utf-8").read().splitlines()):
        for tok in line.split():
            n = norm(tok)
            if n:
                words.append({"word": tok, "norm": n, "line": li + 1})
    return words


def whisper_words(path):
    data = json.load(open(path, encoding="utf-8"))
    out = []
    for seg in data["transcription"]:
        text = seg["text"].strip()
        n = norm(text)
        if not n:
            continue
        out.append({"text": text, "norm": n,
                    "start": seg["offsets"]["from"] / 1000,
                    "end": seg["offsets"]["to"] / 1000})
    return out


def sim(a, b):
    return SequenceMatcher(None, a, b).ratio()


def align(sw, ww, gap=-0.4):
    """Needleman-Wunsch over words; match score = similarity - 0.5."""
    n, m = len(sw), len(ww)
    S = [[0.0] * (m + 1) for _ in range(n + 1)]
    P = [[None] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        S[i][0], P[i][0] = S[i - 1][0] + gap, "up"
    for j in range(1, m + 1):
        S[0][j], P[0][j] = S[0][j - 1] + gap, "left"
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            d = S[i - 1][j - 1] + sim(sw[i - 1]["norm"], ww[j - 1]["norm"]) - 0.5
            u = S[i - 1][j] + gap
            l = S[i][j - 1] + gap
            S[i][j], P[i][j] = max((d, "diag"), (u, "up"), (l, "left"))
    i, j, pairs = n, m, {}
    while i > 0 or j > 0:
        p = P[i][j]
        if p == "diag":
            if sim(sw[i - 1]["norm"], ww[j - 1]["norm"]) >= 0.5:
                pairs[i - 1] = j - 1
            i, j = i - 1, j - 1
        elif p == "up":
            i -= 1
        else:
            j -= 1
    return pairs


def main(script_path, whisper_path, out_path):
    sw, ww = script_words(script_path), whisper_words(whisper_path)
    pairs = align(sw, ww)
    for k, w in enumerate(sw):
        if k in pairs:
            w["start"], w["end"] = ww[pairs[k]]["start"], ww[pairs[k]]["end"]
            w["matched"] = True
    # interpolate unmatched words between matched neighbours (monotonic)
    idx = [k for k, w in enumerate(sw) if w.get("matched")]
    total = ww[-1]["end"] if ww else 0
    for k, w in enumerate(sw):
        if w.get("matched"):
            continue
        prev = max((p for p in idx if p < k), default=None)
        nxt = min((p for p in idx if p > k), default=None)
        t0 = sw[prev]["end"] if prev is not None else 0.0
        t1 = sw[nxt]["start"] if nxt is not None else total
        lo = prev if prev is not None else -1
        hi = nxt if nxt is not None else len(sw)
        span = hi - lo
        w["start"] = t0 + (t1 - t0) * (k - lo - 1) / max(span - 1, 1)
        w["end"] = t0 + (t1 - t0) * (k - lo) / max(span - 1, 1)
        w["matched"] = False
    lines = {}
    for w in sw:
        L = lines.setdefault(w["line"], {"line": w["line"], "start": w["start"], "end": w["end"]})
        L["end"] = w["end"]
    out = {"words": [{k: w[k] for k in ("word", "line", "start", "end", "matched")} for w in sw],
           "lines": list(lines.values()),
           "match_rate": round(len(idx) / max(len(sw), 1), 3)}
    json.dump(out, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"words={len(sw)} whisper={len(ww)} matched={len(idx)} rate={out['match_rate']}")
    for L in out["lines"]:
        print(f"line {L['line']}: {L['start']:.2f} → {L['end']:.2f}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
