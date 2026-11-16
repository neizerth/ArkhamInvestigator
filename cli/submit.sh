#!/bin/bash
# Submit a local build via EAS. For iOS, prefers App Store Connect API key
# (EXPO_ASC_*) so no Apple ID / 2FA code is required.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

platform="${1:-ios}"
ext="${2:-ipa}"

env_file="$ROOT/.env.local"
if [[ -f "$env_file" ]]; then
	set -a
	# shellcheck disable=SC1090
	source "$env_file"
	set +a
elif [[ "$platform" == "ios" ]]; then
	echo "Missing .env.local with EXPO_ASC_* / EXPO_APPLE_TEAM_ID (see .env.example)" >&2
	exit 1
fi

if [[ "$platform" == "ios" ]]; then
	# ASC API key → fully non-interactive (no 2FA). Partial config is an error.
	asc_set=0
	[[ -n "${EXPO_ASC_API_KEY_PATH:-}" ]] && asc_set=1
	[[ -n "${EXPO_ASC_KEY_ID:-}" ]] && asc_set=1
	[[ -n "${EXPO_ASC_ISSUER_ID:-}" ]] && asc_set=1

	if [[ "$asc_set" -eq 1 ]]; then
		missing=()
		[[ -n "${EXPO_ASC_API_KEY_PATH:-}" ]] || missing+=(EXPO_ASC_API_KEY_PATH)
		[[ -n "${EXPO_ASC_KEY_ID:-}" ]] || missing+=(EXPO_ASC_KEY_ID)
		[[ -n "${EXPO_ASC_ISSUER_ID:-}" ]] || missing+=(EXPO_ASC_ISSUER_ID)
		if ((${#missing[@]})); then
			echo "Incomplete ASC API key in .env.local: missing ${missing[*]} (see .env.example)" >&2
			exit 1
		fi
		if [[ ! -f "$EXPO_ASC_API_KEY_PATH" ]]; then
			echo "EXPO_ASC_API_KEY_PATH not found: $EXPO_ASC_API_KEY_PATH" >&2
			exit 1
		fi
	else
		echo "Note: no EXPO_ASC_* in .env.local — eas submit will use the API key assigned on EAS (eas credentials), if any." >&2
	fi

	if [[ -z "${EXPO_APPLE_TEAM_ID:-}" ]]; then
		echo "Missing EXPO_APPLE_TEAM_ID in .env.local (see .env.example)" >&2
		exit 1
	fi
fi

VERSION=$(node -p "require('./package.json').version")
path="${VERSION}.${ext}"

if [[ ! -f "$path" ]]; then
	echo "Build not found: ${path} (run npm run build:${platform} first)" >&2
	exit 1
fi

echo "Submitting ${platform} build ${path}"
eas submit -p "${platform}" --path="${path}" --profile production --non-interactive
