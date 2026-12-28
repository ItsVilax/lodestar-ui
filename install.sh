#!/usr/bin/env sh
# Lodestar UI installer for macOS / Linux. No Node.js required (uses curl/wget + tar).
#
#   curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh
#   curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --harness claude-code,codex,dsh
#   ./install.sh --project --harness opencode,claude-code --dir ./my-skills
set -eu

REPO="ItsVilax/lodestar-ui"
BRANCH="main"
SKILL="lodestar-ui"
ARCHIVE_URL="${LODESTAR_UI_ARCHIVE_URL:-https://github.com/${REPO}/archive/refs/heads/${BRANCH}.tar.gz}"

HARNESS_ARG=""
PROJECT=0
DRY_RUN=0
EXTRA_DIRS=""

usage() {
  cat <<'EOF'
Lodestar UI installer - installs the lodestar-ui Agent Skill.

Usage: install.sh [options]

Options:
  -a, --harness <list>   Comma-separated harness ids, or "all" (default: all)
  -g, --global           Install for the current user (default)
  -p, --project          Install into the current project instead
      --dir <dir>        Extra custom skills directory (repeatable)
      --dry-run          Show what would change without writing files
  -h, --help             Show this help

Harnesses:
  claude-code, codex, opencode, antigravity, dsh, hermes, agents
  Aliases: claude, openai, google, deepseek, deepseek-harness, hermes-agent, universal, generic
  "all" installs: claude-code, codex, opencode, antigravity, dsh, hermes, agents

Examples:
  curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh
  curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/refs/heads/main/install.sh | sh -s -- --harness claude-code,codex
  ./install.sh --project --harness opencode
  ./install.sh --dir ./my-skills
EOF
}

need_value() {
  [ "$2" -ge 2 ] || { echo "error: $1 needs a value" >&2; exit 2; }
}

while [ $# -gt 0 ]; do
  case "$1" in
    -a|--harness)
      need_value "$1" $#
      HARNESS_ARG="${HARNESS_ARG},$2"
      shift 2
      ;;
    --harness=*)
      HARNESS_ARG="${HARNESS_ARG},${1#*=}"
      shift
      ;;
    -g|--global)
      PROJECT=0
      shift
      ;;
    -p|--project)
      PROJECT=1
      shift
      ;;
    --dir)
      need_value "$1" $#
      EXTRA_DIRS="${EXTRA_DIRS}
$2"
      shift 2
      ;;
    --dir=*)
      EXTRA_DIRS="${EXTRA_DIRS}
${1#*=}"
      shift
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    -v|--version)
      echo "lodestar-ui (latest ${BRANCH})"
      exit 0
      ;;
    *)
      echo "error: unknown option: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

IDS=""
add_id() {
  case " ${IDS} " in
    *" $1 "*) ;;
    *) IDS="${IDS} $1" ;;
  esac
}

resolve_id() {
  case "$1" in
    claude|claude-code) echo "claude-code" ;;
    codex|openai) echo "codex" ;;
    opencode) echo "opencode" ;;
    antigravity|antigravity-cli|google) echo "antigravity" ;;
    dsh|deepseek|deepseek-harness) echo "dsh" ;;
    hermes|hermes-agent) echo "hermes" ;;
    agents|universal|generic) echo "agents" ;;
    *) return 1 ;;
  esac
}

harness_label() {
  case "$1" in
    claude-code) echo "Claude Code" ;;
    codex) echo "OpenAI Codex" ;;
    opencode) echo "OpenCode" ;;
    antigravity) echo "Google Antigravity" ;;
    dsh) echo "DeepSeek Harness (DSH)" ;;
    hermes) echo "Hermes Agent" ;;
    agents) echo "Universal Agent Skills (.agents)" ;;
  esac
}

harness_rels() {
  case "$1" in
    claude-code) echo ".claude/skills" ;;
    codex) echo ".agents/skills" ;;
    opencode) if [ "$PROJECT" = 1 ]; then echo ".opencode/skills"; else echo ".config/opencode/skills"; fi ;;
    antigravity) if [ "$PROJECT" = 1 ]; then echo ".agents/skills"; else echo ".gemini/config/skills"; fi ;;
    dsh) echo ".dsh/skills" ;;
    hermes) if [ "$PROJECT" = 1 ]; then echo ".agents/skills"; else echo ".hermes/skills"; fi ;;
    agents) echo ".agents/skills" ;;
  esac
}

if [ -z "$HARNESS_ARG" ]; then HARNESS_ARG="all"; fi
old_ifs=$IFS
IFS=','
for raw in $HARNESS_ARG; do
  raw=$(printf '%s' "$raw" | tr '[:upper:]' '[:lower:]' | tr -d '[:space:]')
  [ -n "$raw" ] || continue
  if [ "$raw" = "all" ] || [ "$raw" = "*" ]; then
    for d in claude-code codex opencode antigravity dsh hermes agents; do add_id "$d"; done
  else
    id=$(resolve_id "$raw") || { echo "error: unknown harness '$raw'. Supported: claude-code, codex, opencode, antigravity, dsh, hermes, agents (or all)." >&2; exit 2; }
    add_id "$id"
  fi
done
IFS=$old_ifs

TMP=""
cleanup() {
  if [ -n "$TMP" ] && [ -d "$TMP" ]; then rm -rf "$TMP"; fi
}
trap cleanup EXIT HUP INT TERM

SRC=""
if [ "$DRY_RUN" = 0 ]; then
  TMP=$(mktemp -d "${TMPDIR:-/tmp}/lodestar-ui.XXXXXX") || { echo "error: cannot create temp directory" >&2; exit 1; }
  echo "Downloading Lodestar UI (${BRANCH})..."
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL "$ARCHIVE_URL" -o "$TMP/repo.tar.gz" || { echo "error: download failed: $ARCHIVE_URL" >&2; exit 1; }
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "$TMP/repo.tar.gz" "$ARCHIVE_URL" || { echo "error: download failed: $ARCHIVE_URL" >&2; exit 1; }
  else
    echo "error: curl or wget is required" >&2
    exit 1
  fi
  tar -xzf "$TMP/repo.tar.gz" -C "$TMP" || { echo "error: could not extract archive" >&2; exit 1; }
  SRC="$TMP/lodestar-ui-${BRANCH}/skills/${SKILL}"
  [ -f "$SRC/SKILL.md" ] || { echo "error: SKILL.md not found in downloaded archive" >&2; exit 1; }
fi

SCOPE_LABEL="global"
BASE="$HOME"
if [ "$PROJECT" = 1 ]; then
  SCOPE_LABEL="project"
  BASE="$PWD"
fi

TARGETS=""
install_one() {
  dest="$1"
  label="$2"
  case "
${TARGETS}
" in
    *"
${dest}
"*) return 0 ;;
  esac
  TARGETS="${TARGETS}${TARGETS:+
}${dest}"
  if [ "$DRY_RUN" = 1 ]; then
    echo "  [dry-run] ${label} -> ${dest}"
  else
    mkdir -p "$(dirname "$dest")"
    rm -rf "$dest"
    cp -R "$SRC" "$dest"
    echo "  [ok] ${label} -> ${dest}"
  fi
}

echo "Lodestar UI -> ${SCOPE_LABEL} install"
for id in $IDS; do
  label=$(harness_label "$id")
  for rel in $(harness_rels "$id"); do
    install_one "${BASE%/}/${rel}/${SKILL}" "$label"
  done
done

while IFS= read -r d; do
  [ -n "$d" ] || continue
  case "$d" in
    "~") d="$HOME" ;;
    "~/"*) d="$HOME/${d#\~/}" ;;
  esac
  case "$d" in
    /*) ;;
    *) d="$PWD/$d" ;;
  esac
  install_one "${d%/}/${SKILL}" "Custom directory"
done <<EOF
${EXTRA_DIRS}
EOF

if [ "$DRY_RUN" = 1 ]; then
  echo "Dry run - nothing was written."
else
  echo "Done. Start a new session in your harness and ask a design question, or invoke /${SKILL}."
fi
