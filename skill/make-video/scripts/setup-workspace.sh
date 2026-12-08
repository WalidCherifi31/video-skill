#!/usr/bin/env bash
# Create or refresh a video workspace from the installed plugin.
# Usage: setup-workspace.sh <pluginRoot> <workspace> [--update]
#   new:      copies engine + styles + brands + example, runs npm ci, registers.
#   --update: refreshes engine files and the plugin's styles; never touches videos/ or your own brands/styles.
set -euo pipefail
src="${1:?pluginRoot}"; ws="${2:?workspace}"; mode="${3:-new}"
[ -d "$src/engine" ] || { echo "not a video-skill plugin folder: $src"; exit 1; }
ver=$(python3 -c "import json;print(json.load(open('$src/.claude-plugin/plugin.json'))['version'])")
if [ "$mode" != "--update" ] && [ -f "$ws/.video-workspace.json" ]; then echo "already a workspace: $ws (use --update)"; exit 1; fi
mkdir -p "$ws/videos" "$ws/brands" "$ws/styles"
old_lock=$(shasum "$ws/package-lock.json" 2>/dev/null | cut -d" " -f1 || true)
# engine: src/, tools/, configs, lockfile (registry.gen.ts is regenerated)
rsync -a --exclude node_modules --exclude 'src/registry.gen.ts' "$src/engine/" "$ws/"
# the plugin's styles replace the workspace copies of the same name; other style folders stay
for s in "$src"/styles/*/; do n=$(basename "$s"); rsync -a --delete "$s" "$ws/styles/$n/"; done
# brand kits and the worked example: only added when missing (never overwrite your edits)
for b in "$src"/brands/*/; do [ -d "$b" ] || continue; n=$(basename "$b"); [ -e "$ws/brands/$n" ] || rsync -a "$b" "$ws/brands/$n/"; done
for e in "$src"/examples/*/; do [ -d "$e" ] || continue; n=$(basename "$e"); [ -e "$ws/videos/_example-$n" ] || rsync -a "$e" "$ws/videos/_example-$n/"; done
python3 - "$ws" "$ver" <<'PY'
import json, os, re, sys, datetime
ws, ver = sys.argv[1:]
styles = {}
for n in sorted(os.listdir(os.path.join(ws, 'styles'))):
    p = os.path.join(ws, 'styles', n, 'style.md')
    if os.path.exists(p):
        m = re.search(r'^version:\s*(\S+)', open(p, encoding='utf-8').read(), re.M)
        styles[n] = m.group(1) if m else '?'
json.dump({'plugin_version': ver, 'updated': datetime.date.today().isoformat(), 'styles': styles}, open(os.path.join(ws, '.video-workspace.json'), 'w'), indent=2)
print('styles:', styles)
PY
cd "$ws"
# reinstall packages only for a new workspace or when the engine lockfile changed (npm ci also wipes
# the Chrome that Remotion downloads into node_modules, 140 MB)
new_lock=$(shasum package-lock.json | cut -d" " -f1)
if [ ! -d node_modules ] || [ "$old_lock" != "$new_lock" ]; then npm ci --no-audit --no-fund; else echo "packages unchanged"; fi
node tools/register.mjs
echo "workspace ready: $ws (plugin $ver)"
