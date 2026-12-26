#!/usr/bin/env bash
# Builds the site and publishes it to GitHub Pages (the gh-pages branch).
set -euo pipefail
cd "$(dirname "$0")/.."
root=$PWD
remote=$(git remote get-url origin)
npm run build
site=$(mktemp -d)
trap 'rm -rf "$site"' EXIT
if git ls-remote --exit-code --heads "$remote" gh-pages >/dev/null; then
  git clone -q --depth 1 --branch gh-pages "$remote" "$site"
  git -C "$site" rm -rqf .
else
  git init -q -b gh-pages "$site"
  git -C "$site" remote add origin "$remote"
fi
cp -r "$root/out/." "$site"
cd "$site"
git add -A
if git diff --cached --quiet; then
  echo "Nothing changed."
  exit 0
fi
git commit -q -m "Publish site"
git push -q origin gh-pages
echo "Published. The site updates in about a minute."
