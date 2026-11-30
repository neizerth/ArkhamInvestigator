# RU origin (`ota-rex.ahlcg.org`)

Generic S3-compatible origin for clients that cannot reach Cloudflare.

Provider is **env-only** (`REX_S3_*`). Deploy target: Yandex Object Storage + Cloud Functions + API Gateway.

## Rollout order

### 1. Bucket + keys

In Yandex Cloud console (or `yc`):

1. Create Object Storage bucket `ota-rex` (`ru-central1`).
2. Static access key for a service account with read/write on that bucket.
3. Public-read objects (ACL on publish already sets this).
4. Fill `infra/ota/.env` (`REX_S3_*`, `REX_S3_PUBLIC_BASE`).

### 2. Publish export to rex

```bash
set -a && source ../.env && set +a
npm run ota:publish:rex -- --dir ./dist/ota-export --channel production --runtime 55.0.0 --platform android --promote
```

Or both origins: `npm run ota:publish -- ...`

### 3. HTTP origin (Cloud Function + API Gateway)

Install [yc CLI](https://yandex.cloud/en/docs/cli/quickstart), `yc init`, select the folder.

```bash
cd infra/ota/rex
chmod +x ./deploy.sh
./deploy.sh
```

What it does:

1. Bundles `handler.mjs` → CJS zip
2. Creates/updates function `ota-rex` with `REX_S3_*` env
3. Allows unauthenticated invoke
4. Creates/updates API Gateway `ota-rex` from `api-gateway.yaml`

Then DNS (registrar / CF **DNS only**, grey cloud):

```
ota-rex.ahlcg.org  CNAME  <gateway-domain from deploy output>
```

### 4. Check

```bash
curl -sS https://ota-rex.ahlcg.org/health
curl -sS -H 'expo-platform: android' -H 'expo-runtime-version: 55.0.0' \
  -H 'expo-channel-name: production' https://ota-rex.ahlcg.org/
```

Manifest asset URLs point at `REX_S3_PUBLIC_BASE` (bucket), not through the function body.

## Handler

[`handler.mjs`](./handler.mjs) — same protocol surface as the calvin Worker (`/health`, `/`, `/assets/*`).
