#!/usr/bin/env python3
"""Fine word timing for styles that show one word at a time (style story-telling §9).

The script gives the words, Whisper's DTW alignment gives a time per letter group, the
voice-over's own pauses give the clause starts. Same output format as tools/captions.py.

Needs the files tools/timing.sh leaves in <videoDir>/timing (vo16k.wav, words_refined.json).
usage: python3 styles/story-telling/tools/timing-fine.py <videoDir> <language>      → <videoDir>/timing/captions.json
       (the coarse track is kept as captions.coarse.json)
"""
import array, difflib, json, math, os, re, shutil, subprocess, sys, wave

MODEL = os.environ.get('WHISPER_MODEL', os.path.expanduser('~/.cache/whisper.cpp/ggml-large-v3-turbo-q5_0.bin'))
DTW = os.environ.get('WHISPER_DTW', 'large.v3.turbo')
DIACRITICS = re.compile('[ً-ْٰـ]')
FOLD = str.maketrans({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ة': 'ه', 'ى': 'ي', 'ئ': 'ي', 'ؤ': 'و'})


def letters(s):
    return re.sub(r'[^\w]|_', '', DIACRITICS.sub('', s)).translate(FOLD).lower()


def pauses(wav):
    """Silences ≥ 0.18 s under −38 dB, as (start, end)."""
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'silencedetect=noise=-38dB:d=0.18', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    a = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]
    b = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
    return list(zip(a, b))


def onset(wav):
    """f(t) → when the sound really starts if t falls in a short dip (0.05–0.2 s) before it, else t."""
    with wave.open(wav) as f:
        n = f.getframerate() // 100
        a = array.array('h', f.readframes(f.getnframes()))
    db = [20 * math.log10(max(1, math.sqrt(sum(x * x for x in a[i:i + n]) / n))) for i in range(0, len(a) - n, n)]
    quiet = sorted(db)[int(len(db) * 0.95)] - 24

    def snap(t):
        i = j = int(round(t * 100))
        while j < len(db) and db[j] < quiet:
            j += 1
        return j / 100 if 5 <= j - i <= 20 else t
    return snap


def main(video, lang):
    t = os.path.join(video, 'timing')
    wav = os.path.join(t, 'vo16k.wav')
    subprocess.run(['whisper-cli', '-m', MODEL, '-l', lang, '-dtw', DTW, '-nfa', '-ojf', '-of', os.path.join(t, 'dtw'), '-f', wav],
                   check=True, capture_output=True)
    raw = json.load(open(os.path.join(t, 'dtw.json'), encoding='utf-8', errors='replace'))['transcription']
    script = json.load(open(os.path.join(t, 'words_refined.json'), encoding='utf-8'))['words']
    sil = pauses(wav)

    # 1. one (letter, start, end) per heard letter: a token is spoken between the previous token's time and its own
    heard, prev = [], 0.0
    for tok in (x for s in raw for x in s['tokens']):
        at = tok.get('t_dtw', -1) / 100
        if tok['text'].startswith('[_') or at < 0:
            continue
        begin = prev
        for s0, s1 in sil:              # speech cannot start before a pause has ended
            if begin < s1 <= at + 0.12 and s0 >= begin - 0.15:
                begin = s1
        end = max(at, begin + 0.02)
        ls = letters(tok['text'])
        for k, c in enumerate(ls):
            heard.append((c, begin + (end - begin) * k / len(ls), begin + (end - begin) * (k + 1) / len(ls)))
        prev = end

    # 2. match the script's letters to the heard letters
    sc = [(c, i) for i, w in enumerate(script) for c in letters(w['word'])]
    m = difflib.SequenceMatcher(None, [c for c, _ in sc], [h[0] for h in heard], autojunk=False)
    pos = {}
    for a, b, n in m.get_matching_blocks():
        for k in range(n):
            pos[a + k] = b + k
    starts, matched, at = [], 0, 0
    for i, w in enumerate(script):
        n = len(letters(w['word']))
        hit = next((k for k in range(at, at + n) if k in pos), None)
        if hit is None:
            starts.append(None)
        else:                           # first letters misheard: step back over them
            h = heard[pos[hit]]
            starts.append(max(0.0, h[1] - 0.06 * (hit - at)))
            matched += 1
        at += n

    # 3. clause starts sit exactly on the end of the pause before them; gaps are filled evenly
    for i, s in enumerate(starts):
        if s is None:
            continue
        for s0, s1 in sil:
            if s0 - 0.05 < s < s1 + 0.12 and (i == 0 or starts[i - 1] is None or starts[i - 1] < s0):
                starts[i] = s1
    for i, s in enumerate(starts):
        if s is None:
            j = next((k for k in range(i + 1, len(starts)) if starts[k] is not None), None)
            lo = starts[i - 1] if i else 0.0
            hi = starts[j] if j is not None else lo + 0.5
            starts[i] = lo + (hi - lo) / ((j or i + 1) - i + 1)
    # 4. a word whose time falls in the short silence before it starts with its sound (ثاني, صج: 0.1 s early otherwise)
    snap = onset(wav)
    starts = [snap(s) for s in starts]
    for i in range(1, len(starts)):
        starts[i] = max(starts[i], starts[i - 1] + 0.08)

    out = []
    for i, w in enumerate(script):
        end = starts[i + 1] if i + 1 < len(script) else max(w['end'], starts[i] + 0.4)
        for s0, s1 in sil:
            if starts[i] < s0 < end:
                end = s0
                break
        out.append({'i': i, 'text': DIACRITICS.sub('', w['word']), 't': round(starts[i], 3), 'end': round(end, 3), 'line': w.get('line')})
    dst, old = os.path.join(t, 'captions.json'), os.path.join(t, 'captions.coarse.json')
    if os.path.exists(dst) and not os.path.exists(old):
        shutil.copy(dst, old)
    json.dump({'words': out}, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    gaps = [b - a for a, b in zip(starts, starts[1:])]
    print(f'{len(out)} words ({matched} matched by letters), {starts[0]:.2f}–{out[-1]["end"]:.2f} s')
    print(f'shown < 0.15 s: {sum(g < 0.149 for g in gaps)}, < 0.2 s: {sum(g < 0.199 for g in gaps)}, shortest {min(gaps):.2f} s')
    loose = [w['text'] for w in out if any(s0 + 0.05 < w['t'] < s1 - 0.01 for s0, s1 in sil)]
    print('words starting inside a pause:', loose or 'none')
    print('pauses with no word at their end:', [round(s1, 2) for _, s1 in sil[:-1] if not any(abs(x - s1) < 0.03 for x in starts)] or 'none')
    print(' '.join(f"{w['i']}:{w['text']}@{w['t']:.2f}" for w in out))


if __name__ == '__main__':
    main(*sys.argv[1:3])
