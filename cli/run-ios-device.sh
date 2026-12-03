#!/usr/bin/env sh
# Build/install via Expo, then launch with ios-deploy when CoreDevice
# (devicectl) cannot see older phones (e.g. iPhone 7 / iOS 15).
set -eu

ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

UDID="${IOS_DEVICE_UDID:-}"
BUNDLE_ID="${IOS_BUNDLE_ID:-com.arkhaminvestigator.dev}"
EXPECT_BUNDLE_ID="com.arkhaminvestigator.dev"

current_bundle_id() {
  # Prefer Debug PRODUCT_BUNDLE_IDENTIFIER from the Xcode project.
  sed -n 's/.*PRODUCT_BUNDLE_IDENTIFIER = \([^;]*\);.*/\1/p' \
    ios/Investigator.xcodeproj/project.pbxproj 2>/dev/null | head -1
}

ensure_dev_ios_project() {
  if [ ! -f ios/Investigator.xcodeproj/project.pbxproj ]; then
    echo "ios/ missing — running development prebuild..." >&2
    npm run i:pd
    return
  fi
  current="$(current_bundle_id || true)"
  if [ "$current" != "$EXPECT_BUNDLE_ID" ]; then
    echo "ios/ bundle id is '${current:-unknown}', need $EXPECT_BUNDLE_ID" >&2
    echo "Running development prebuild (npm run i:pd)..." >&2
    npm run i:pd
  fi
}

find_built_app() {
  # Expo PRODUCT_NAME follows app.config name ("AI Dev" → "AI Dev.app").
  # Keep AIDev.app as a legacy fallback.
  ls -dt \
    "$HOME"/Library/Developer/Xcode/DerivedData/Investigator-*/Build/Products/Debug-iphoneos/"AI Dev.app" \
    "$HOME"/Library/Developer/Xcode/DerivedData/Investigator-*/Build/Products/Debug-iphoneos/AIDev.app \
    2>/dev/null | head -1 || true
}

ensure_dev_ios_project

set +e
if [ -n "$UDID" ]; then
  MODE=development npx expo run:ios --device "$UDID"
else
  MODE=development npx expo run:ios --device
fi
EXPO_STATUS=$?
set -e

APP="$(find_built_app)"

if [ -z "$APP" ] || [ ! -d "$APP" ]; then
  echo "No built AI Dev.app / AIDev.app under DerivedData; expo exit=$EXPO_STATUS" >&2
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
