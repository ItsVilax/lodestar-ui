#!/usr/bin/env sh
# Lodestar UI one-line installer (macOS / Linux).
# Delegates to the Lodestar CLI via npx:
#   curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/main/install.sh | sh
#   curl -fsSL https://raw.githubusercontent.com/ItsVilax/lodestar-ui/main/install.sh | sh -s -- --harness claude-code,codex
set -eu

REPO="ItsVilax/lodestar-ui"

if ! command -v node >/dev/null 2>&1; then
  echo "Lodestar UI installer requires Node.js 18+ — https://nodejs.org" >&2
  exit 1
fi

if ! command -v npx >/dev/null 2>&1; then
  echo "npx was not found. Install Node.js 18+ (which includes npm/npx) and re-run." >&2
  exit 1
fi

exec npx -y "github:${REPO}" install "$@"
