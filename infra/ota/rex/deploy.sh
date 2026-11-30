#!/usr/bin/env bash
# Package + deploy ota-rex Cloud Function (Yandex).
# Prerequisites: yc CLI logged in, infra/ota/.env with REX_S3_*, folder selected.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REX="$(cd "$(dirname "$0")" && pwd)"
# shellcheck disable=SC1091
set -a && source "$ROOT/.env" && set +a

FUNCTION_NAME="${YC_FUNCTION_NAME:-ota-rex}"
RUNTIME="${YC_FUNCTION_RUNTIME:-nodejs22}"
MEMORY="${YC_FUNCTION_MEMORY:-256m}"
TIMEOUT="${YC_FUNCTION_TIMEOUT:-10s}"
ENTRYPOINT="index.handler"

if ! command -v yc >/dev/null 2>&1; then
	echo "yc CLI not found. Install: https://yandex.cloud/en/docs/cli/quickstart" >&2
	exit 1
fi

for v in REX_S3_ENDPOINT REX_S3_ACCESS_KEY_ID REX_S3_SECRET_ACCESS_KEY REX_S3_BUCKET; do
	if [[ -z "${!v:-}" ]]; then
		echo "Missing $v in infra/ota/.env" >&2
		exit 1
	fi
done

cd "$REX"
if [[ -f package-lock.json ]]; then
	npm ci --omit=dev
else
	npm install --omit=dev
fi

DIST="$REX/dist-function"
ZIP="$REX/ota-rex-function.zip"
rm -rf "$DIST" "$ZIP"
mkdir -p "$DIST"

npx --yes esbuild@0.25.0 handler.mjs \
	--bundle \
	--platform=node \
	--target=node22 \
	--format=cjs \
	--outfile="$DIST/index.js"

# Parent rex/package.json is "type":"module"; force CJS for the zip.
printf '%s\n' '{"type":"commonjs"}' >"$DIST/package.json"

(
	cd "$DIST"
	zip -qr "$ZIP" index.js package.json
)

echo "Packed $ZIP ($(wc -c <"$ZIP") bytes)"

ENV_CSV=$(
	cat <<EOF
REX_S3_ENDPOINT=${REX_S3_ENDPOINT},REX_S3_REGION=${REX_S3_REGION:-ru-central1},REX_S3_ACCESS_KEY_ID=${REX_S3_ACCESS_KEY_ID},REX_S3_SECRET_ACCESS_KEY=${REX_S3_SECRET_ACCESS_KEY},REX_S3_BUCKET=${REX_S3_BUCKET},REX_S3_FORCE_PATH_STYLE=${REX_S3_FORCE_PATH_STYLE:-true},REX_S3_PUBLIC_BASE=${REX_S3_PUBLIC_BASE:-},DEFAULT_CHANNEL=${DEFAULT_CHANNEL:-production},DEFAULT_RUNTIME=${DEFAULT_RUNTIME:-55.0.0},ORIGIN_NAME=rex
EOF
)

if ! yc serverless function get --name "$FUNCTION_NAME" >/dev/null 2>&1; then
	yc serverless function create --name "$FUNCTION_NAME"
fi

yc serverless function allow-unauthenticated-invoke "$FUNCTION_NAME" >/dev/null 2>&1 || true

yc serverless function version create \
	--function-name="$FUNCTION_NAME" \
	--runtime "$RUNTIME" \
	--entrypoint "$ENTRYPOINT" \
	--memory "$MEMORY" \
	--execution-timeout "$TIMEOUT" \
	--source-path "$ZIP" \
	--environment "$ENV_CSV"

FUNCTION_ID="$(yc serverless function get --name "$FUNCTION_NAME" --format json | python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])')"
echo "FUNCTION_ID=$FUNCTION_ID"

SPEC_OUT="$REX/api-gateway.generated.yaml"
sed "s/\${FUNCTION_ID}/$FUNCTION_ID/g" "$REX/api-gateway.yaml" >"$SPEC_OUT"
echo "Wrote $SPEC_OUT"

GATEWAY_NAME="${YC_API_GATEWAY_NAME:-ota-rex}"
if yc serverless api-gateway get --name "$GATEWAY_NAME" >/dev/null 2>&1; then
	yc serverless api-gateway update --name "$GATEWAY_NAME" --spec "$SPEC_OUT"
else
	yc serverless api-gateway create --name "$GATEWAY_NAME" --spec "$SPEC_OUT"
fi

DOMAIN="$(yc serverless api-gateway get --name "$GATEWAY_NAME" --format json | python3 -c 'import sys,json; print(json.load(sys.stdin).get("domain",""))')"
echo
echo "Gateway domain: https://$DOMAIN"
echo "Next: DNS CNAME ota-rex.ahlcg.org → $DOMAIN (grey cloud / no CF proxy)"
echo "Smoke: curl -sS https://$DOMAIN/health"
