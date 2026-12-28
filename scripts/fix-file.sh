#!/bin/sh
# Fix one markdown file in place: known slips (terminology.txt), then formatting.
# Editors call this on save; `npm run fix` does the same for the whole repo.
# Agent-written (.ai.md) and generated (.gen.md) files are left alone.
set -u
file="${1:?usage: scripts/fix-file.sh <file.md>}"
cd "$(dirname "$0")/.." || exit 1
case "$file" in
  *.ai.md|*.gen.md|*/node_modules/*|*/.changes/*|*/.worktrees/*) exit 0 ;;
  *.md) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0
bin=node_modules/.bin
[ -x "$bin/textlint" ] || { echo "run npm install first" >&2; exit 1; }
"$bin/textlint" --fix "$file" >/dev/null 2>&1
# The leading colon passes a literal path, so this file alone is linted.
"$bin/markdownlint-cli2" --fix ":$file" >/dev/null 2>&1
exit 0
