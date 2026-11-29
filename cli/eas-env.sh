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

# If a custom local workdir is set, EAS requires it empty.
if [[ -n "${EAS_LOCAL_BUILD_WORKINGDIR:-}" ]]; then
	mkdir -p "$EAS_LOCAL_BUILD_WORKINGDIR"
	# Clear leftover from interrupted builds ("Workingdir is not empty").
	find "$EAS_LOCAL_BUILD_WORKINGDIR" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
fi

# Stale CMake/.cxx under host node_modules can pin libworklets.so to a previous
# EAS temp path after --local builds. Wipe before android so ninja reconfigures.
_is_android=0
_is_local=0
for _arg in "$@"; do
	case "$_arg" in
		android | -p=android | --platform=android) _is_android=1 ;;
		--local) _is_local=1 ;;
	esac
done
# Also match `build -p android` style (platform as next argv after -p).
_prev=""
for _arg in "$@"; do
	if [[ "$_prev" == "-p" || "$_prev" == "--platform" ]] && [[ "$_arg" == "android" ]]; then
		_is_android=1
	fi
	_prev="$_arg"
done
if [[ $_is_android -eq 1 && $_is_local -eq 1 ]]; then
	rm -rf \
		"$ROOT/node_modules/react-native-reanimated/android/.cxx" \
		"$ROOT/node_modules/react-native-worklets/android/.cxx"
fi

exec eas "$@"
