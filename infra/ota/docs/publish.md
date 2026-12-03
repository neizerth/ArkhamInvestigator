# Publish / promote / sync

## Prerequisites

1. Create Cloudflare R2 bucket: `ota-calvin` (calvin only).
2. Create rex S3 bucket: `ota-rex` (any S3-compatible provider).
3. Create R2 API token + rex static access keys.
4. Put secrets in `infra/ota/.env` (never commit).
5. `cd infra/ota && npm install`
6. `cd infra/ota/calvin/worker && npm install --legacy-peer-deps`

## Deploy primary Worker (calvin)

```bash
cd infra/ota/calvin/worker
npx wrangler login
npx wrangler deploy --env calvin
```

Route: `ota-calvin.ahlcg.org/*` (Cloudflare zone `ahlcg.org`).

RU origin (`ota-rex`):

```bash
npm run ota:deploy:rex
```

See [`../rex/README.md`](../rex/README.md). DNS for `ota-rex.ahlcg.org` must **not** be Cloudflare-proxied.

## Publish

Export (Hermes `.hbc` — do **not** rename to `.js`):

```bash
npx expo export --platform ios --output-dir dist/ota-export
# or android
npx expo export --platform android --output-dir dist/ota-export
```

`ota:publish` reads either raw `metadata.json` from `expo export`, or a normalized
`dist/ota-export/<platform>/bundle.hbc` layout. Hermes bytecode must match the
Hermes inside the installed binary (same RN / same lockfile as the store build).
A mismatched or `.hbc→.js` rename causes download-to-100% then `ErrorRecovery` crash
(especially with `disableAntiBrickingMeasures`).

Broken iOS update → rollback pointer (clients return to embedded):

```bash
npm run ota:promote -- --type rollback --channel production --runtime 55.0.0 --platform ios
```

**Both origins** (same `updateId`):

```bash
set -a && source ./infra/ota/.env && set +a
npm run ota:publish -- --dir ./dist/ota-export --channel production --runtime 55.0.0 --platform android --promote
```

**Calvin only** (R2):

```bash
npm run ota:publish:calvin -- --dir ./dist/ota-export --channel production --runtime 55.0.0 --platform android --promote
```

**Rex only** (local export → rex bucket, does not read calvin):

```bash
npm run ota:publish:rex -- --dir ./dist/ota-export --channel production --runtime 55.0.0 --platform android --promote
```

Repeat for `ios` if needed (separate pointer per platform).

## Promote / rollback

Both origins (same pointer):

```bash
npm run ota:promote -- --update-id <uuid> --channel production --runtime 55.0.0 --platform android
npm run ota:promote -- --type rollback --channel production --runtime 55.0.0 --platform android
```

Single origin: `ota:promote:calvin` / `ota:promote:rex`.

## Prune old updates

Keeps every `latest.json` pointer plus the `--keep` newest `updates/<id>/` trees (default 2). Dry-run unless `--execute`.

```bash
set -a && source ./infra/ota/.env && set +a
npm run ota:prune -- --keep 2
npm run ota:prune -- --keep 2 --execute
```

Single origin: `ota:prune:calvin` / `ota:prune:rex`.

## status.json

Publish `ota_hosts` (calvin then rex) in the data package from `config/hosts.json` so clients without env can still discover mirrors.
