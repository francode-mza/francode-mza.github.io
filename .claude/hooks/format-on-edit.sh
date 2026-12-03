#!/usr/bin/env bash
# format-on-edit: runs dprint on every TypeScript/JSON file the model writes or edits.
# PostToolUse hook (Edit|Write|MultiEdit|NotebookEdit). Always exits 0; formatting never blocks.
#
# settings.json invokes it through the same git alias trick as test-gate.sh so one bash
# file covers macOS, Linux and Windows (Git for Windows). The nearest dprint.json wins:
# a file under a frontend is formatted with that frontend's config, anything else with the
# root one (e2e/, ops/, secrets/).

payload=$(cat 2>/dev/null)
[ -n "$payload" ] || exit 0

file=$(printf '%s' "$payload" | grep -oE '"file_path"[[:space:]]*:[[:space:]]*"(\\.|[^"\\])*"' | head -n 1 \
    | sed -e 's/^"file_path"[[:space:]]*:[[:space:]]*"//' -e 's/"$//' -e 's/\\\//\//g')
[ -n "$file" ] || exit 0
[ -f "$file" ] || exit 0

case "$file" in
    *.ts|*.tsx|*.mts|*.cts|*.js|*.mjs|*.cjs|*.jsx|*.json|*.jsonc) ;;
    *) exit 0 ;;
esac
case "$file" in
    */node_modules/*|*/dist/*|*/target/*) exit 0 ;;
esac

repo_root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
case "$file" in
    /*) abs="$file" ;;
    *) abs="$repo_root/$file" ;;
esac
case "$abs" in
    "$repo_root"/*) ;;
    *) exit 0 ;;
esac

dir=$(dirname "$abs")
while [ "$dir" != "/" ] && [ "$dir" != "$repo_root" ] && [ ! -f "$dir/dprint.json" ]; do
    dir=$(dirname "$dir")
done
[ -f "$dir/dprint.json" ] || exit 0

dprint_bin="$repo_root/node_modules/.bin/dprint"
[ -x "$dprint_bin" ] || dprint_bin="$dir/node_modules/.bin/dprint"
[ -x "$dprint_bin" ] || { echo "format-on-edit: dprint not installed; run 'bun install' at the root" >&2; exit 0; }

(cd "$dir" && "$dprint_bin" fmt "$abs" >/dev/null 2>&1) || echo "format-on-edit: dprint fmt failed on $abs" >&2
exit 0
