# Host contract

## Ordering policy

**Primary first, RU second.** Short lists only.

Example env (comma-separated):

```bash
EXPO_PUBLIC_OTA_HOSTS="https://ota-calvin.ahlcg.org,https://ota-rex.ahlcg.org"
# Optional once Cloudflare data/assets are ready:
# EXPO_PUBLIC_DATA_HOSTS="https://data.ahlcg.org,https://data-ru.ahlcg.org"
# EXPO_PUBLIC_ASSET_HOSTS="https://assets.ahlcg.org,https://assets-ru.ahlcg.org"
```

Matching `status.json` fields (merge after env, unique, env wins order):

```json
{
  "ota_hosts": [
    "https://ota-calvin.ahlcg.org",
    "https://ota-rex.ahlcg.org"
  ],
  "data_hosts": [],
  "asset_hosts": []
}
```

## Current defaults

From `config/hosts.json`:

- OTA primary: `ota-calvin.ahlcg.org` (Cloudflare Worker + R2)
- OTA RU: `ota-rex.ahlcg.org` (S3-compatible origin via `REX_S3_*`; DNS must not proxy through CF)
- Data / assets primary: GitHub InvestigatorData (temporary)
- Data / assets RU: unset until provisioned

## App merge rules (already implemented)

1. Env hosts are permanent candidates.
2. Remote `status.json` hosts append (deduped).
3. Probe only when the merged fingerprint changes (or Diagnostics Detect).
4. First alive host becomes active.
