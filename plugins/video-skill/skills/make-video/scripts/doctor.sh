#!/usr/bin/env bash
# Checks what make-video needs on this Mac. Prints one line per requirement; exit 1 if any is missing.
# Usage: doctor.sh [workspace]
ok=1
need() { if command -v "$1" >/dev/null 2>&1; then echo "✓ $1 ($($2 2>&1 | head -1))"; else echo "✗ $1 missing: $3"; ok=0; fi; }
need node "node --version" "install Node 20+ (https://nodejs.org or: brew install node)"
if command -v node >/dev/null; then v=$(node -p 'process.versions.node.split(".")[0]'); [ "$v" -ge 20 ] || { echo "✗ node $v is too old: need 20+"; ok=0; }; fi
need npm "npm --version" "comes with Node"
need ffmpeg "ffmpeg -version" "brew install ffmpeg"
need python3 "python3 --version" "xcode-select --install (or brew install python)"
need whisper-cli "echo whisper.cpp" "brew install whisper-cpp"
model="${WHISPER_MODEL:-$HOME/.cache/whisper.cpp/ggml-large-v3-turbo-q5_0.bin}"
if [ -f "$model" ]; then echo "✓ whisper model ($model)"; else
  echo "✗ whisper model missing: $model"
  echo "    mkdir -p ~/.cache/whisper.cpp && curl -L -o ~/.cache/whisper.cpp/ggml-large-v3-turbo-q5_0.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q5_0.bin"
  echo "    (or set WHISPER_MODEL to a model you already have)"; ok=0; fi
if [ -n "${1:-}" ]; then
  if [ -f "$1/.video-workspace.json" ]; then echo "✓ workspace $1"; else echo "✗ $1 is not a video workspace (run setup-workspace.sh)"; ok=0; fi
  [ -d "$1/node_modules/remotion" ] && echo "✓ workspace packages installed" || { echo "✗ workspace packages missing: cd \"$1\" && npm ci"; ok=0; }
fi
echo "MCP (checked by the skill, not here): Soundza (sound stage), Icons8 (optional)"
[ $ok = 1 ] && echo "ALL OK" || { echo "SOMETHING IS MISSING"; exit 1; }
