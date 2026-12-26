#!/usr/bin/env bash
#
# format-file.sh — Format a single file using the project's configured formatters.
#
# Usage:
#   .agents/hooks/format-file.sh <file_path>
#
# Each agent has its own resolver script (format-file-{claude,codex,cursor,antigravity}.sh)
# that parses that tool's hook payload and invokes this with a plain file path.
# Exit 0 always — never break the agent flow.
# All output suppressed — formatting is fire-and-forget.
# Unfixable lint errors should be caught by `npm run lint`, not here.

FILE_PATH="$1"

# --- Guard clauses ---

[ -z "$FILE_PATH" ] && exit 0
[ -f "$FILE_PATH" ] || exit 0
[[ "$FILE_PATH" == */node_modules/* ]] && exit 0
[[ "$(basename "$FILE_PATH")" == "package-lock.json" ]] && exit 0

# --- Resolve project root from the edited file's location ---

find_package_root() {
  local dir="$1"
  while [ "$dir" != "/" ]; do
    [ -f "$dir/package.json" ] && echo "$dir" && return
    # Don't escape the repository. In a worktree `.git` is a file
    [ -e "$dir/.git" ] && return
    dir="$(dirname "$dir")"
  done
}

ABS_FILE_PATH="$(cd "$(dirname "$FILE_PATH")" && pwd)/$(basename "$FILE_PATH")"
PKG_DIR="$(find_package_root "$(dirname "$ABS_FILE_PATH")")"
[ -z "$PKG_DIR" ] && exit 0

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

PRETTIER="$PKG_DIR/node_modules/.bin/prettier"
ESLINT="$SCRIPT_DIR/eslint-fix-only.mts"
STYLELINT="$PKG_DIR/node_modules/.bin/stylelint"

# Prettier and Stylelint look for ignore files only in the current directory
cd "$PKG_DIR" || exit 0

# --- Format ---

# Prettier skips file types that it doesn't support
run_prettier() {
  [ -x "$PRETTIER" ] && "$PRETTIER" --write "$ABS_FILE_PATH" &>/dev/null
}

# Prettier always goes last, because neither linter runs it, and their fixes don't follow its style
case "${FILE_PATH##*.}" in
  ts|tsx|js|jsx|mjs|cjs|mts|cts|astro)
    [ -f "$ESLINT" ] && node "$ESLINT" "$ABS_FILE_PATH" &>/dev/null
    ;;

  css|scss)
    # Stylelint wants empty lines only between multiline rules, so one-line rules have to be expanded first
    run_prettier
    [ -x "$STYLELINT" ] && "$STYLELINT" --fix --ignore-path .prettierignore "$ABS_FILE_PATH" &>/dev/null
    ;;
esac

run_prettier

exit 0
