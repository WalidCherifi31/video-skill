#!/usr/bin/env python3
"""Master a rendered film's audio to the style's delivery target (style.md §11).

Remotion has no limiter, so loudness is set after the render:
gain → oversampled peak limiter → AAC, video stream copied untouched.
The gain is iterated until integrated loudness lands on target, and the FINAL MP4
(after the AAC encode) is measured, because the codec can push true peak back up.

usage: python3 tools/master.py <in.mp4> <out.mp4> [--lufs -14] [--tp -1.0]
"""
import argparse, os, re, subprocess, sys, tempfile


def measure(path):
    """Integrated loudness (LUFS) and true peak (dBTP) of a file's audio."""
    err = subprocess.run(
        ['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-map', '0:a:0', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        capture_output=True, text=True).stderr
    summary = err[err.rfind('Summary:'):]
    i = float(re.search(r'I:\s+(-?[\d.]+) LUFS', summary).group(1))
    tp = float(re.search(r'Peak:\s+(-?[\d.]+|-inf) dBFS', summary).group(1))
    return i, tp


def master_audio(src, dst, gain_db, ceiling_db):
    limit = 10 ** (ceiling_db / 20)
    af = (f'volume={gain_db:.2f}dB,aresample=192000,'
          f'alimiter=limit={limit:.4f}:attack=1:release=60:level=0,aresample=48000')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0:a:0', '-af', af, '-c:a', 'pcm_s24le', dst], check=True)


def mux(video, audio, out):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-i', audio, '-map', '0:v:0', '-map', '1:a:0',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--lufs', type=float, default=-14.0)
    ap.add_argument('--tp', type=float, default=-1.0)
    a = ap.parse_args()

    i0, tp0 = measure(a.src)
    print(f'in : I {i0:.1f} LUFS  TP {tp0:.1f} dBTP')
    gain, ceiling = a.lufs - i0, a.tp - 0.5  # limiter ceiling leaves headroom for the AAC encode
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, 'm.wav')
        for _ in range(6):
            master_audio(a.src, wav, gain, ceiling)
            i, _tp = measure(wav)
            if abs(i - a.lufs) <= 0.2:
                mux(a.src, wav, a.dst)
                fi, ftp = measure(a.dst)
                if ftp <= a.tp and abs(fi - a.lufs) <= 0.5:
                    print(f'out: I {fi:.1f} LUFS  TP {ftp:.1f} dBTP  (gain {gain:+.1f} dB, ceiling {ceiling:.1f})')
                    return 0
                if ftp > a.tp:
                    ceiling -= ftp - a.tp + 0.2
                    continue
            gain += a.lufs - i
    print('could not reach target', file=sys.stderr)
    return 1


if __name__ == '__main__':
    sys.exit(main())
