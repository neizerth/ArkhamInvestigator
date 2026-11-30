# OTA multi-host (SDK 55)

## Native binary required

`updates.disableAntiBrickingMeasures: true` and `checkAutomatically: "NEVER"` are baked into the native binary. A **new store build** (Play / ASC) is required before runtime host override and JS-driven auto/manual updates work.

Smoke after shipping:

1. Cold start with auto updates on — LoadScreen progress if an update downloads, then immediate reload.
2. Diagnostics → OTA — toggle Auto/Manual, Update now, Detect automatically, Apply custom URL (restart toast).
3. Confirm current update block shows `updateId` / embedded / emergency flags.

## Rollback (ops)

Not a client version picker. Use Expo:

```sh
eas update:rollback
```

- Republish a previous update as channel latest, or
- Roll back clients to the **embedded** store bundle.

Launch failures fall back via native **emergency launch** to embedded.

## Hosts

- `EXPO_PUBLIC_OTA_HOSTS` — comma-separated permanent candidates (baked).
- `status.json` `ota_hosts` — remote candidates from `arkham-investigator-data`.
- Probe runs only when the merged list fingerprint changes (or Detect automatically).


## Multi-host OTA

Primary / RU OTA origins:

- `https://ota-calvin.ahlcg.org` — Cloudflare Worker + R2 `ota-calvin`
- `https://ota-rex.ahlcg.org` — S3-compatible origin `ota-rex` via `REX_S3_*` (outside Cloudflare; RU networks often block CF IPs)

Infra lives in [`infra/ota/`](../../infra/ota/README.md).

Auto-update remains **on by default**; Diagnostics can switch to manual.

Publish / promote / sync: see [`infra/ota/docs/publish.md`](../../infra/ota/docs/publish.md).
Smoke: [`infra/ota/docs/smoke.md`](../../infra/ota/docs/smoke.md).
