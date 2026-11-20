#!/usr/bin/env bash
# Render every Purcell Ventures Monthly cover to a 1080x1440 PNG with a throwaway headless
# Chrome (its own profile, so it never touches a Chrome window you have open).
#
#   npm run dev                                     # in one terminal
#   scripts/render-monthly-covers.sh <out-dir> [base-url]
#
# Cover ids are read from app/monthly/covers.ts.
set -euo pipefail
OUT="${1:?usage: render-monthly-covers.sh <out-dir> [base-url]}"
BASE="${2:-http://localhost:3000}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
mkdir -p "$OUT"
IDS=$(grep -oE '^    id: "[a-z0-9-]+"' "$ROOT/app/monthly/covers.ts" | sed -E 's/.*"(.*)"/\1/')
# Warm each route first so a dev server is not mid-compile (and showing its badge) at capture.
for id in $IDS; do curl -s -o /dev/null "$BASE/monthly/covers/$id"; done
for id in $IDS; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
    --user-data-dir="$PROFILE" --window-size=1080,1440 --force-device-scale-factor=1 \
    --virtual-time-budget=6000 --screenshot="$OUT/monthly-issue-1-$id.png" \
    "$BASE/monthly/covers/$id" >/dev/null 2>&1
  echo "$OUT/monthly-issue-1-$id.png"
done
