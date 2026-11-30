# OTA architecture (calvin primary + rex failover)

## Origins

| Role | Hostname | Compute | Storage |
| --- | --- | --- | --- |
| Primary OTA | `https://ota-calvin.ahlcg.org` | Cloudflare Worker | Cloudflare R2 `ota-calvin` |
| RU OTA | `https://ota-rex.ahlcg.org` | Serverless HTTP (any host) | S3-compatible bucket `ota-rex` via `REX_S3_*` |

Why split:
- Many RU networks block Cloudflare IPs.
- RU failover must be **outside Cloudflare** end-to-end (DNS + compute + storage).
- Rex provider is env-only — switch Object Storage / Function host without renaming code paths.

Both origins speak the **same Expo Updates protocol** and use the **same object key layout**.  
The app fails over at host level via `EXPO_PUBLIC_OTA_HOSTS` / `status.json.ota_hosts` (calvin first, rex second).

## Routes (both origins)

- `GET /` or `GET /manifest` — Expo Updates protocol manifest
- `GET /assets/...` — launch bundle + assets referenced by the manifest
- `GET /health` — origin identity (`calvin` / `rex`)

## Object key layout (R2 and rex S3)

```
manifests/<channel>/<runtime>/<platform>/latest.json
updates/<updateId>/manifest.json
updates/<updateId>/<platform>/bundle.js
updates/<updateId>/<platform>/assets/<assetKey>
```

`latest.json` pointer:

```json
{
  "updateId": "uuid",
  "createdAt": "2026-11-29T00:00:00.000Z",
  "runtimeVersion": "55.0.0",
  "channel": "production",
  "platform": "android",
  "type": "update"
}
```

Rollback to embedded: `"type": "rollback"` via `ota:promote` / `*:promote:*`.

## Code layout

- `infra/ota/publish.mjs` / `promote.mjs` — both origins
- `infra/ota/calvin` — R2 publish / promote / Cloudflare Worker
- `infra/ota/rex` — S3 publish / promote / HTTP handler (`REX_S3_*`)
- `infra/ota/scripts` — shared `publishExport` / `promotePointer`

## Data / assets (content hosts)

Separate from OTA protocol hosts. Temporary defaults remain GitHub Pages until dedicated data/assets hosts are provisioned. See `config/hosts.json`.

## Client policy

- Auto OTA update is **on by default** (`otaAutoUpdate = true`).
- Manual override lives in Diagnostics → OTA.
- Host probe/failover is already implemented in the app.
