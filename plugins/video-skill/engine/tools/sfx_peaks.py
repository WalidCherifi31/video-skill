#!/usr/bin/env python3
"""Measure every SFX in a video's sfx/ folder and record it in sfx/manifest.json.

For each .wav: duration and `peak`, the time of its loudest 10 ms window. The style
places a sound by its HIT time, so the file starts at hit − peak.
Other manifest fields (Soundza id, title, page, AI tag) are kept as they are.

usage: python3 tools/sfx_peaks.py videos/<slug>/sfx
"""
import json, os, struct, subprocess, sys


def analyse(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '8000', '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    s = struct.unpack('<%dh' % (len(raw) // 2), raw)
    w = 80
    rms = [(sum(x * x for x in s[i:i + w]) / w) ** .5 for i in range(0, max(1, len(s) - w), w)]
    pk = max(range(len(rms)), key=lambda i: rms[i])
    return round(len(s) / 8000, 3), round(pk * 0.01, 3)


def main(folder):
    mpath = os.path.join(folder, 'manifest.json')
    manifest = json.load(open(mpath, encoding='utf-8')) if os.path.exists(mpath) else {}
    for f in sorted(os.listdir(folder)):
        if not f.endswith('.wav'):
            continue
        dur, peak = analyse(os.path.join(folder, f))
        manifest.setdefault(f, {}).update({'duration': dur, 'peak': peak})
        print(f'{f:50s} dur {dur:5.2f}s  peak {peak:.2f}s')
    json.dump(manifest, open(mpath, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main(sys.argv[1])
