#!/usr/bin/env bash
# Three.js Reels · bulk renderer
# By default renders all 100 scenes in BOTH portrait (1080×1920) and landscape (1920×1080).
#
#   ./render.sh                  # everything
#   ./render.sh --portrait       # 9:16 only
#   ./render.sh --landscape      # 16:9 only
#   ./render.sh --portrait 0 4   # first 5 scenes, portrait only

set -e
cd "$(dirname "$0")"

echo "▶ Three.js Reels · bulk renderer"
echo

command -v ffmpeg >/dev/null 2>&1 || { echo "× ffmpeg not found.  brew install ffmpeg"; exit 1; }
echo "✓ ffmpeg: $(ffmpeg -version | head -1)"

command -v node >/dev/null 2>&1 || { echo "× node not found"; exit 1; }
echo "✓ node:   $(node --version)"

CHROME_MAC="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
[[ ! -x "$CHROME_MAC" ]] && [[ -z "$CHROME" ]] && echo "⚠ Chrome not at default path; set CHROME env var if needed."

if [[ ! -d node_modules/puppeteer-core ]]; then
  echo "→ installing puppeteer-core..."
  npm install --silent puppeteer-core
fi
echo "✓ deps installed"
echo

node render.js "$@"
