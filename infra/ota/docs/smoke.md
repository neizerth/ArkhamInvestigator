# Smoke checklist — first fresh native build

Requires a **new** native binary (baked: `disableAntiBrickingMeasures`, `checkAutomatically: NEVER`).

## Env for the build

```bash
EXPO_PUBLIC_OTA_HOSTS="https://ota-calvin.ahlcg.org,https://ota-rex.ahlcg.org"
```

Optional once data/assets Cloudflare hosts exist:

```bash
EXPO_PUBLIC_DATA_HOSTS="..."
EXPO_PUBLIC_ASSET_HOSTS="..."
```

## Preflight (server)

- [ ] `GET https://ota-calvin.ahlcg.org/health` → `origin: calvin` (Cloudflare)
- [ ] `GET https://ota-rex.ahlcg.org/health` → `origin: rex` (DNS not CF-proxied)
- [ ] Manifest request with `expo-platform` + `expo-runtime-version: 55.0.0` + `expo-channel-name: production` returns 200 or 204
- [ ] Asset URL from manifest downloads successfully on both origins
- [ ] After `ota:publish` (or `:rex`), rex bucket has the same updateId / pointer

## App smoke

- [ ] Cold start with auto-update ON downloads/applies when a newer update exists (LoadScreen progress → reload)
- [ ] Diagnostics → OTA shows current update identity (`updateId`, runtime, channel, embedded/emergency)
- [ ] Detect automatically prefers calvin when reachable
- [ ] With calvin blocked / unreachable, Detect / probe lands on rex
- [ ] Manual Apply URL works for both hosts (restart toast for host change)
- [ ] Manual mode disables auto check; Update now still works
- [ ] Data host still loads `status.json` from GitHub (temporary) or Cloudflare data host when configured
- [ ] Android default asset host behaves as configured
- [ ] iOS default artwork asset host remains unset until explicit apply

## Failover note

Host failover is client-side (ordered probe). Keep lists short: calvin then rex.
