#!/bin/bash
# Sync repo www/ to the public site host via FTP (curl only — no npm FTP deps).
#
# Required (.env.local): WEB_FTP_HOST, WEB_FTP_USER, WEB_FTP_PASSWORD
# Optional:
#   WEB_FTP_PORT=21
#   WEB_FTP_SECURE=true|false
#   WEB_FTP_REMOTE_ROOT=
#   WEB_FTP_SITE_PATH=/inv
#   WEB_FTP_WELLKNOWN_PATH=/.well-known
#   WEB_FTP_PUBLIC_ORIGIN=https://ahlcg.org
#   WEB_FTP_VERBOSE=true
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

load_env_file() {
	local file="$1"
	[[ -f "$file" ]] || return 0
	set -a
	# shellcheck disable=SC1090
	source "$file"
	set +a
}

load_env_file "$ROOT/.env.local"
load_env_file "$ROOT/.env"

require() {
	local name="$1"
	if [[ -z "${!name:-}" ]]; then
		echo "Missing $name (set in .env.local)" >&2
		exit 1
	fi
}

require WEB_FTP_HOST
require WEB_FTP_USER
require WEB_FTP_PASSWORD

PORT="${WEB_FTP_PORT:-21}"
SECURE="$(printf '%s' "${WEB_FTP_SECURE:-false}" | tr '[:upper:]' '[:lower:]')"
REMOTE_ROOT="${WEB_FTP_REMOTE_ROOT:-/}"
SITE_PATH="${WEB_FTP_SITE_PATH:-/inv}"
WELLKNOWN_PATH="${WEB_FTP_WELLKNOWN_PATH:-/.well-known}"
PUBLIC_ORIGIN="${WEB_FTP_PUBLIC_ORIGIN:-https://ahlcg.org}"
PUBLIC_ORIGIN="${PUBLIC_ORIGIN%/}"
VERBOSE="$(printf '%s' "${WEB_FTP_VERBOSE:-false}" | tr '[:upper:]' '[:lower:]')"

LOCAL_WWW="$ROOT/www"
LOCAL_WELLKNOWN="$LOCAL_WWW/.well-known"

if [[ ! -d "$LOCAL_WWW" ]]; then
	echo "Local site missing: $LOCAL_WWW" >&2
	exit 1
fi
if [[ ! -d "$LOCAL_WELLKNOWN" ]]; then
	echo "Local well-known missing: $LOCAL_WELLKNOWN" >&2
	exit 1
fi

normalize_remote() {
	local path="${1:-/}"
	path="${path//\\//}"
	if [[ -z "$path" || "$path" == "/" ]]; then
		echo "/"
		return
	fi
	path="/${path#/}"
	path="${path%/}"
	echo "$path"
}

join_remote() {
	local out=""
	local part cleaned
	for part in "$@"; do
		cleaned="$(normalize_remote "$part")"
		[[ "$cleaned" == "/" ]] && continue
		out="${out}${cleaned}"
	done
	if [[ -z "$out" ]]; then
		echo "/"
	else
		echo "$out"
	fi
}

is_skipped() {
	local name="$1"
	shift
	local s
	for s in "$@"; do
		[[ "$name" == "$s" ]] && return 0
	done
	return 1
}

REMOTE_ROOT="$(normalize_remote "$REMOTE_ROOT")"
SITE_PATH="$(normalize_remote "$SITE_PATH")"
WELLKNOWN_PATH="$(normalize_remote "$WELLKNOWN_PATH")"
REMOTE_SITE="$(join_remote "$REMOTE_ROOT" "$SITE_PATH")"
REMOTE_WELLKNOWN="$(join_remote "$REMOTE_ROOT" "$WELLKNOWN_PATH")"

CURL_OPTS=(--silent --show-error --fail --ftp-create-dirs)
if [[ "$SECURE" == "true" ]]; then
	CURL_OPTS+=(--ssl --ftp-ssl)
	echo "FTPS ${WEB_FTP_HOST}:${PORT}"
else
	echo "FTP ${WEB_FTP_HOST}:${PORT}"
fi
if [[ "$VERBOSE" == "true" ]]; then
	CURL_OPTS=(--show-error --fail --ftp-create-dirs -v)
	[[ "$SECURE" == "true" ]] && CURL_OPTS+=(--ssl --ftp-ssl)
fi

echo "  site:       $LOCAL_WWW → $REMOTE_SITE"
echo "  well-known: $LOCAL_WELLKNOWN → $REMOTE_WELLKNOWN"

upload_file() {
	local local_file="$1"
	local remote_file="$2"
	local rel="${local_file#"$ROOT"/}"
	echo "  ↑ $rel → $remote_file"
	curl "${CURL_OPTS[@]}" \
		--user "${WEB_FTP_USER}:${WEB_FTP_PASSWORD}" \
		-T "$local_file" \
		"ftp://${WEB_FTP_HOST}:${PORT}${remote_file}"
}

upload_tree() {
	local local_dir="$1"
	local remote_dir="$2"
	shift 2

	local local_path name remote_path
	while IFS= read -r local_path; do
		[[ -z "$local_path" ]] && continue
		name="$(basename "$local_path")"
		[[ "$name" == ".DS_Store" ]] && continue
		if is_skipped "$name" "$@"; then
			continue
		fi

		if [[ "$remote_dir" == "/" ]]; then
			remote_path="/$name"
		else
			remote_path="${remote_dir%/}/$name"
		fi

		if [[ -d "$local_path" ]]; then
			upload_tree "$local_path" "$remote_path"
		elif [[ -f "$local_path" ]]; then
			upload_file "$local_path" "$remote_path"
		fi
	done < <(find "$local_dir" -mindepth 1 -maxdepth 1 | LC_ALL=C sort)
}

echo
echo "Uploading site…"
upload_tree "$LOCAL_WWW" "$REMOTE_SITE" ".well-known"

echo
echo "Uploading well-known…"
upload_tree "$LOCAL_WELLKNOWN" "$REMOTE_WELLKNOWN"

echo
echo "✓ site sync done"
echo "  ${PUBLIC_ORIGIN}${SITE_PATH}/"
echo "  ${PUBLIC_ORIGIN}${WELLKNOWN_PATH}/apple-app-site-association"
