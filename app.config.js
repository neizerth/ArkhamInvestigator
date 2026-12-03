const pkg = require("./package.json");
const { versionCode } = require("./app.version.json");

const dev =
  process.env.MODE === "development" ||
  process.env.EAS_BUILD_PROFILE === "development";
// Install identity (Play/side-by-side). iOS bundle id + Android applicationId.
const packageId = dev ? "com.arkhaminvestigator.dev" : "com.arkhaminvestigator";
// Stable Android namespace / Java path — do not flip with MODE (avoids MainApplication churn).
const androidPackage = "com.arkhaminvestigator";
const name = dev ? "AI Dev" : "Investigator";
// Dev launcher only for local/EAS developmentClient builds — never store IPA/AAB.
const includeDevClient = dev;

// EAS Update runtime id for the iPhone 7-capable freeze binary (SDK 55).
// Later "57.0.0" on main. Do not ship store OTA against a mismatched native SDK.
const runtimeVersion = "55.0.0";
const defaultUpdateUrl =
  "https://u.expo.dev/5adfba1a-a202-4ecb-8450-1079290f35b8";
const otaHosts = (process.env.EXPO_PUBLIC_OTA_HOSTS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const updatesUrl = otaHosts[0] || defaultUpdateUrl;

module.exports = {
  expo: {
    name,
    slug: "arkham-investigator",
    version: pkg.version,
    orientation: "portrait",
    icon: "./assets/images/icon1024.png",
    scheme: "inv",
    userInterfaceStyle: "dark",
    newArchEnabled: true,
    runtimeVersion,
    // Keep expo-dev-client in package.json for `MODE=development`, but do not
    // autolink it into production / preview / rustore native binaries.
    ...(!includeDevClient && {
      autolinking: {
        exclude: [
          "expo-dev-client",
          "expo-dev-launcher",
          "expo-dev-menu",
          "expo-dev-menu-interface",
        ],
      },
    }),
    updates: {
      url: updatesUrl,
      // Runtime Auto/Manual is JS-driven; native must not auto-check on load.
      checkAutomatically: "NEVER",
      fallbackToCacheTimeout: 0,
      // Required for Updates.setUpdateURLAndRequestHeadersOverride (multi-host).
      disableAntiBrickingMeasures: true,
      requestHeaders: {
        "expo-channel-name": "production",
      },
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: packageId,
      // Keep in sync with android.versionCode (app.version.json) for ASC uniqueness.
      buildNumber: String(versionCode),
      associatedDomains: [
        "applinks:ahlcg.org",
        "applinks:neizerth.github.io",
      ],
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
        NFCReaderUsageDescription:
          "Read and write NFC tags for game accessories and diagnostics.",
        NSBluetoothAlwaysUsageDescription:
          "Connect to remote NFC readers over Bluetooth.",
        NSBluetoothPeripheralUsageDescription:
          "Connect to remote NFC readers over Bluetooth.",
        // DeviceMotion / future seat-from-tilt OTA — Accelerometer alone is fine without this.
        NSMotionUsageDescription:
          "Detect phone tilt on the table to select the active player.",
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/icon.png",
        backgroundColor: "#000",
      },
      package: androidPackage,
      versionCode,
      permissions: [
        "android.permission.BLUETOOTH",
        "android.permission.BLUETOOTH_ADMIN",
        "android.permission.BLUETOOTH_CONNECT",
        "android.permission.BLUETOOTH_SCAN",
        "android.permission.NFC",
      ],
      // expo-sensors (Pedometer/DeviceMotion) merges this in; we only use
      // Accelerometer for table-tilt seat pick — avoid Play "health app" policy.
      blockedPermissions: ["android.permission.ACTIVITY_RECOGNITION"],

      intentFilters: [
        {
          action: "VIEW",
          autoVerify: true,
          category: ["BROWSABLE", "DEFAULT"],
          data: [
            { scheme: "https", host: "ahlcg.org", pathPrefix: "/inv" },
          ],
        },
        {
          action: "VIEW",
          autoVerify: true,
          category: ["BROWSABLE", "DEFAULT"],
          data: [
            {
              scheme: "https",
              host: "neizerth.github.io",
              pathPrefix: "/ArkhamInvestigator",
            },
          ],
        },
      ],
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png",
    },
    plugins: [
      [
        "expo-audio",
        {
          "microphonePermission": false,
          "backgroundAudio": false,
        },
      ],
      "expo-router",
      "expo-web-browser",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/logo-dark.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#000",
        },
      ],
      "expo-asset",
      ...(includeDevClient ? ["expo-dev-client"] : []),
      "expo-sqlite",
      "expo-updates",
      [
        "react-native-ble-plx",
        {
          isBackgroundEnabled: false,
          neverForLocation: true,
          bluetoothAlwaysPermission:
            "Allow $(PRODUCT_NAME) to connect to remote NFC readers over Bluetooth.",
        },
      ],
      [
        "react-native-nfc-manager",
        {
          nfcPermission:
            "Allow $(PRODUCT_NAME) to read and write NFC tags for game accessories and diagnostics.",
          // TAG only — NDEF in readersession.formats is rejected by ASC (ITMS-90778) on SDK 26+
          includeNdefEntitlement: false,
        },
      ],
      [
        "react-native-edge-to-edge",
        {
          android: {
            // Prevent Android from applying a contrasting (often light) scrim behind
            // the 3-button navigation bar in edge-to-edge mode.
            enforceNavigationBarContrast: false,
          },
        },
      ],
      "./plugins/withIosMinDeploymentTarget",
      "./plugins/withAndroidGradleMemory",
      "./plugins/withChaosOddsMainApplication",
      [
        "expo-build-properties",
        {
          ios: {
            deploymentTarget: "15.5",
          },
          android: {
            compileSdkVersion: 36,
            targetSdkVersion: 36,
            buildToolsVersion: "36.0.0",
            ndkVersion: "27.0.12077973",
            enableProguardInReleaseBuilds: false,
            enableShrinkResourcesInReleaseBuilds: false,
          },
        },
      ],
      "react-native-navigation-mode",
      // Late: override applicationId after Expo sets it from android.package.
      ["./plugins/withAndroidApplicationId", { applicationId: packageId }],
      "./plugins/withAndroidLocationScope",
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {
        origin: false,
      },
      eas: {
        projectId: "5adfba1a-a202-4ecb-8450-1079290f35b8",
      },
      runtimeVersion,
    },
  },
};
