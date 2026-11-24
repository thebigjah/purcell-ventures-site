#!/bin/zsh
# Releases Purcell Ventures Monthly Issue 1. launchd runs it at 08:00 on 1 Dec 2026
# (co.purcellventures.monthly.release). DRY=1 does every step except commit and push.
#
# Elijah approved the release for 1 Dec on 24 Nov 2026. The cover photo stays as it is: he
# said to ask him before any photo change, so this script never touches photos.
set -u
export PATH="/opt/homebrew/bin:$HOME/.local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
WT="$HOME/.pv-monthly-wt"
LOG="$HOME/.pv-monthly-wt/scripts/release.log"
PAGE="app/monthly/2026-12/page.tsx"
DRY="${DRY:-0}"

say() { print -r -- "[$(date '+%F %T')] $*" | tee -a "$LOG"; }
tell() {  # Telegram through the BH6 notifier, as Paige (the Press editor)
  /opt/homebrew/bin/python3 -c "import sys; sys.path.insert(0, '$HOME/bh6'); import notify; notify.did('paige', sys.argv[1], important=True)" "$1" >/dev/null 2>&1 || true
}
fail() { say "FAILED: $*"; tell "Monthly release FAILED, nothing went live: $*"; exit 1; }

cd "$WT" || fail "worktree missing"
[[ "$(git branch --show-current)" == "monthly-issue-1" ]] || fail "worktree is not on monthly-issue-1"
if [[ "$DRY" != 1 ]] && grep -q 'MONTHLY_LIVE = true' app/monthly/release.ts && \
   curl -s https://purcellventures.co/monthly/2026-12 | grep -q 'index, follow'; then
  say "already live"; exit 0
fi

# 1. Catch up with master so the push is a fast-forward.
git fetch -q origin || fail "git fetch"
git merge -q --no-edit origin/master || { git merge --abort; fail "merge conflict with master"; }

# 2. Keep the PV Card piece true: if Apple has approved it, say it is on the App Store.
STATE=$("$HOME/pv-card/tools/.venv/bin/python" - <<'EOF' 2>/dev/null
import sys; sys.path.insert(0, "/Users/elijahpurcell/pv-card/tools"); import asc
s, o = asc.call("GET", "/v1/appStoreVersions/23fd768f-a003-457f-bf09-ec7b4feb989d")
print(o["data"]["attributes"]["appStoreState"] if s == 200 else "UNKNOWN")
EOF
)
say "PV Card App Store state: ${STATE:-UNKNOWN}"
if [[ "$STATE" == "READY_FOR_SALE" ]]; then
  /opt/homebrew/bin/python3 - "$PAGE" <<'EOF' || fail "PV Card line edit"
import sys
p = sys.argv[1]; s = open(p).read()
old = "Purcell Ventures\n              submitted PV Card to Apple&apos;s App Review on 24 November 2026."
new = "Apple approved PV\n              Card for the App Store, and it is free to download."
if old in s:
    open(p, "w").write(s.replace(old, new, 1))
EOF
elif [[ "$STATE" == "REJECTED" || "$STATE" == "METADATA_REJECTED" || "$STATE" == "DEVELOPER_REJECTED" ]]; then
  tell "Heads up: PV Card is $STATE at Apple. The Monthly still says it was submitted for review on 24 Nov, which stays true."
fi

# 3. The switch.
sed -i '' 's/^export const MONTHLY_LIVE = false;/export const MONTHLY_LIVE = true;/' app/monthly/release.ts
sed -i '' 's/^export const ISSUE_1_PUBLISHED = "[0-9-]*";/export const ISSUE_1_PUBLISHED = "2026-12-01";/' app/monthly/release.ts
grep -q 'MONTHLY_LIVE = true' app/monthly/release.ts || fail "release switch did not flip"

# 4. Build must pass.
[[ -d node_modules ]] || npm ci --no-audit --no-fund >/dev/null 2>&1 || fail "npm ci"
npx next build >> "$LOG" 2>&1 || { git checkout -- app/monthly/release.ts "$PAGE"; fail "next build"; }

if [[ "$DRY" == 1 ]]; then
  git checkout -- app/monthly/release.ts "$PAGE"
  say "DRY RUN OK: merge, PV Card check, switch and build all passed. Nothing committed or pushed."
  exit 0
fi

# 5. Ship.
git add app/monthly/release.ts "$PAGE"
git commit -q -m "Release Purcell Ventures Monthly, Issue 1" || fail "commit"
git push -q origin HEAD:master || fail "push to master"
say "pushed $(git rev-parse --short HEAD) to master"

# 6. A rate-limited deploy fails silently, so check the live page itself.
for i in {1..40}; do
  if curl -s https://purcellventures.co/monthly/2026-12 | grep -q 'index, follow'; then
    LIVE=1; break
  fi
  sleep 30
done
[[ "${LIVE:-0}" == 1 ]] || fail "pushed, but purcellventures.co/monthly/2026-12 is still not live after 20 minutes. Check the Vercel deploy."
curl -s https://purcellventures.co/sitemap.xml | grep -q 'monthly/2026-12' || say "warning: sitemap does not list the issue yet"

# 7. Link it from elijahpurcell.com.
if git -C "$HOME/elijahpurcell-site" rev-parse -q --verify monthly-link >/dev/null; then
  ( cd "$HOME/elijahpurcell-site" && git fetch -q origin && git checkout -q master && git merge -q --ff-only origin/master \
    && git merge -q --no-edit monthly-link && git push -q origin master ) >> "$LOG" 2>&1 \
    && say "elijahpurcell.com monthly-link merged" || say "warning: elijahpurcell.com monthly-link did not merge, do it by hand"
fi

# 8. Tell search engines (IndexNow covers Bing and Yandex; Google Search Console stays manual).
KEY=$(ls "$HOME/.pv-monthly-wt/public/"*.txt 2>/dev/null | xargs -n1 basename | grep -E '^[a-f0-9]{32}\.txt$' | head -1 | sed 's/\.txt$//')
if [[ -n "$KEY" ]]; then
  curl -s -o /dev/null -w '%{http_code}' -X POST https://api.indexnow.org/indexnow -H 'content-type: application/json' \
    -d "{\"host\":\"purcellventures.co\",\"key\":\"$KEY\",\"keyLocation\":\"https://purcellventures.co/$KEY.txt\",\"urlList\":[\"https://purcellventures.co/monthly\",\"https://purcellventures.co/monthly/2026-12\"]}" | xargs -I{} say "indexnow {}"
fi

say "RELEASED"
tell "Purcell Ventures Monthly, Issue 1 is live: https://purcellventures.co/monthly/2026-12 . Left for you: Google Search Console, resubmit the sitemap and request indexing for /monthly and /monthly/2026-12."
launchctl bootout "gui/$(id -u)/co.purcellventures.monthly.release" 2>/dev/null || true
