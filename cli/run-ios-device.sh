#!/usr/bin/env sh
# Build/install via Expo, then launch with ios-deploy when CoreDevice
# (devicectl) cannot see older phones (e.g. iPhone 7 / iOS 15).
set -eu

ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

UDID="${IOS_DEVICE_UDID:-}"
BUNDLE_ID="${IOS_BUNDLE_ID:-com.arkhaminvestigator.dev}"
APP_NAME="${IOS_APP_NAME:-AIDev.app}"

set +e
if [ -n "$UDID" ]; then
  MODE=development npx expo run:ios --device "$UDID"
else
  MODE=development npx expo run:ios --device
fi
EXPO_STATUS=$?
set -e

APP="$(ls -dt "$HOME"/Library/Developer/Xcode/DerivedData/Investigator-*/Build/Products/Debug-iphoneos/"$APP_NAME" 2>/dev/null | head -1 || true)"

if [ -z "$APP" ] || [ ! -d "$APP" ]; then
  echo "No built $APP_NAME found under DerivedData; expo exit=$EXPO_STATUS" >&2
  exit "${EXPO_STATUS:-1}"
fi

if ! command -v ios-deploy >/dev/null 2>&1; then
  echo "ios-deploy missing; install with: brew install ios-deploy" >&2
  exit "${EXPO_STATUS:-1}"
fi

LAUNCH_ARGS="-b $APP --justlaunch --noinstall"
if [ -n "$UDID" ]; then
  LAUNCH_ARGS="--id $UDID $LAUNCH_ARGS"
fi

echo "Launching $BUNDLE_ID via ios-deploy ($APP)"
# ios-deploy may exit non-zero after safequit even when launch succeeded.
set +e
ios-deploy $LAUNCH_ARGS
LAUNCH_STATUS=$?
set -e

if [ "$EXPO_STATUS" -eq 0 ] || [ "$LAUNCH_STATUS" -eq 0 ]; then
  exit 0
fi
exit "$EXPO_STATUS"
