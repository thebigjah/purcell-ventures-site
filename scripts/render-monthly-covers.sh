#!/usr/bin/env bash
# Render every Purcell Ventures Monthly cover to PNG, plus the issue's 1200x630 share card,
# with a throwaway headless Chrome (its own profile, so it never touches a Chrome window
# you have open).
#
#   npm run dev                                     # in one terminal
#   scripts/render-monthly-covers.sh <out-dir> [base-url]
#   SCALE=2 scripts/render-monthly-covers.sh ...    # 2160x2880 covers, for 2K photos
#
# Cover ids are read from app/monthly/covers.ts. The share card goes to
# public/monthly/og-issue-<n>.png in the repo, so commit it after re-rendering.
set -euo pipefail
OUT="${1:?usage: render-monthly-covers.sh <out-dir> [base-url]}"
BASE="${2:-http://localhost:3000}"
SCALE="${SCALE:-1}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
mkdir -p "$OUT"
IDS=$(grep -oE '^    id: "[a-z0-9-]+"' "$ROOT/app/monthly/covers.ts" | sed -E 's/.*"(.*)"/\1/')
NUM=$(grep -oE '^  number: [0-9]+' "$ROOT/app/monthly/covers.ts" | grep -oE '[0-9]+')
shoot() { # url out width height scale
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
    --user-data-dir="$PROFILE" --window-size="$3,$4" --force-device-scale-factor="$5" \
    --virtual-time-budget=20000 --screenshot="$2" "$1" >/dev/null 2>&1
}
# Warm each route first so a dev server is not mid-compile at capture.
for id in $IDS og; do curl -s -o /dev/null "$BASE/monthly/covers/$id"; done
for id in $IDS; do
  shoot "$BASE/monthly/covers/$id" "$OUT/monthly-issue-$NUM-$id.png" 1080 1440 "$SCALE"
  echo "$OUT/monthly-issue-$NUM-$id.png"
done
shoot "$BASE/monthly/covers/og" "$ROOT/public/monthly/og-issue-$NUM.png" 1200 630 1
echo "$ROOT/public/monthly/og-issue-$NUM.png"
