# `infra/ota`

OTA origins for Arkham Investigator.

- `publish.mjs` / `promote.mjs` / `prune.mjs` — **both** origins (shared `updateId`)
- `calvin/` — R2 publish / promote / prune / Worker → `ota-calvin.ahlcg.org`
- `rex/` — S3 publish / promote / prune / handler → `ota-rex.ahlcg.org`
- `config/` — host + key layout
- `scripts/` — shared `publishExport` / `pruneUpdates` helpers
- `docs/` — ops docs

Release **artifacts** live in object storage — not in git.

Quick links:
- [Architecture](docs/architecture.md)
- [Hosts contract](docs/hosts.md)
- [Publish / sync](docs/publish.md)
- [Smoke checklist](docs/smoke.md)
- [Rex origin](rex/README.md)
