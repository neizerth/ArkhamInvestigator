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
