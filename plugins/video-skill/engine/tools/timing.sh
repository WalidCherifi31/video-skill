#!/usr/bin/env bash
# Word timing for a video (DECISIONS.md pipeline step 2): the script gives the words, Whisper the timing.
#   ffmpeg → 16 kHz mono wav → whisper-cli (one word per segment) → align.py → refine_onsets.py → captions.py
# Usage: tools/timing.sh <videoDir> <language: ar|en|…>
# Needs: ffmpeg, whisper-cli, python3; model at $WHISPER_MODEL (default ~/.cache/whisper.cpp/ggml-large-v3-turbo-q5_0.bin).
set -euo pipefail
dir="${1:?usage: timing.sh <videoDir> <lang>}"; lang="${2:?language code, e.g. ar or en}"
here="$(cd "$(dirname "$0")" && pwd)"
model="${WHISPER_MODEL:-$HOME/.cache/whisper.cpp/ggml-large-v3-turbo-q5_0.bin}"
[ -f "$model" ] || { echo "whisper model not found: $model (set WHISPER_MODEL)"; exit 1; }
vo="$(ls "$dir"/vo.* 2>/dev/null | head -1)"; [ -n "$vo" ] || { echo "no vo.* in $dir"; exit 1; }
[ -f "$dir/Script.md" ] || { echo "no Script.md in $dir"; exit 1; }
mkdir -p "$dir/timing"
ffmpeg -v error -y -i "$vo" -ac 1 -ar 16000 "$dir/timing/vo16k.wav"
whisper-cli -m "$model" -l "$lang" -ml 1 -sow -ojf -of "$dir/timing/whisper" -f "$dir/timing/vo16k.wav" >/dev/null 2>&1
python3 "$here/align.py" "$dir/Script.md" "$dir/timing/whisper.json" "$dir/timing/words.json"
python3 "$here/refine_onsets.py" "$dir/timing/vo16k.wav" "$dir/timing/words.json" "$dir/timing/words_refined.json"
python3 "$here/captions.py" "$dir/timing/words_refined.json" "$dir/timing/captions.json"
python3 - "$dir/timing/captions.json" <<'PY'
import json,sys
w=json.load(open(sys.argv[1]))['words']
print(f"{len(w)} words, {w[0]['t']:.2f}–{w[-1]['end']:.2f} s")
print(' '.join(f"{x['i']}:{x['text']}@{x['t']:.2f}" for x in w))
PY
