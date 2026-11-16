#!/bin/bash
# Run `eas` with credentials from .env.local (ASC API key, Apple team, etc.).
# Avoids interactive Apple ID / 2FA prompts when EXPO_ASC_* are set.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

env_file="$ROOT/.env.local"
if [[ -f "$env_file" ]]; then
	set -a
	# shellcheck disable=SC1090
	source "$env_file"
	set +a
fi

exec eas "$@"
