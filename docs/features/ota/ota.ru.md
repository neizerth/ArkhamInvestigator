# OTA multi-host (SDK 55)

## Нужен новый store-бинарь

`updates.disableAntiBrickingMeasures: true` и `checkAutomatically: "NEVER"` зашиты в native. Нужна **новая store-сборка** (Play / ASC), иначе runtime override хоста и JS auto/manual не заработают.

Smoke после выкладки:

1. Cold start с автообновлением — LoadScreen при скачивании, затем сразу reload.
2. Diagnostics → OTA — Auto/Manual, «Обновить», «Определить автоматически», Apply URL (toast перезапуска).
3. Блок текущего update: `updateId` / embedded / emergency.

## Откат (ops)

Не пикер версий на клиенте. Expo:

```sh
eas update:rollback
```

- Republish прошлой OTA как latest канала, или
- Rollback to **embedded** из store-бинаря.

При ошибке запуска — native **emergency launch** на embedded.

## Хосты

- `EXPO_PUBLIC_OTA_HOSTS` — постоянные кандидаты (env).
- `status.json` `ota_hosts` — remote из data-пакета.
- Probe только если fingerprint списка изменился (или кнопка Detect).


## Multi-host OTA

Primary / RU OTA origins:

- `https://ota-calvin.ahlcg.org` — Cloudflare Worker + R2 `ota-calvin`
- `https://ota-rex.ahlcg.org` — S3-совместимый origin `ota-rex` через `REX_S3_*` (вне Cloudflare; в RU часто блокируют CF IP)

Инфра: [`infra/ota/`](../../infra/ota/README.md).

Автообновление **включено по умолчанию**; в Diagnostics можно переключить на manual.

Publish / promote / sync: [`infra/ota/docs/publish.md`](../../infra/ota/docs/publish.md).
Smoke: [`infra/ota/docs/smoke.md`](../../infra/ota/docs/smoke.md).
