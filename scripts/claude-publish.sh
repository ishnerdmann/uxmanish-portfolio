#!/bin/bash
# Used by Claude after editing the portfolio:
# commits every change and packs the new commits into .deploy_tmp/update.bundle,
# which Claude then pushes to GitHub (Netlify redeploys the live site on push).
set -e
cd "$(dirname "$0")/.."
MSG="${1:-Update portfolio}"
git add -A
if ! git diff --cached --quiet; then
  git -c user.name="Manish Chandra Joshi" -c user.email="joshi.manishchandra@gmail.com" commit -qm "$MSG"
fi
git fetch -q origin main || true
COUNT=$(git rev-list --count origin/main..main)
if [ "$COUNT" = "0" ]; then echo "NOTHING_TO_PUSH"; exit 0; fi
mkdir -p .deploy_tmp
rm -f .deploy_tmp/update.bundle
git bundle create .deploy_tmp/update.bundle origin/main..main 2>/dev/null
echo "BUNDLE_READY commits=$COUNT size=$(stat -c %s .deploy_tmp/update.bundle) head=$(git rev-parse HEAD)"
