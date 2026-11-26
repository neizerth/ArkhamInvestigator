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
      url: "https://u.expo.dev/5adfba1a-a202-4ecb-8450-1079290f35b8",
      checkAutomatically: "ON_LOAD",
      fallbackToCacheTimeout: 0,
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: packageId,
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
      },
    },
    androidNavigationBar: {
      visible: "sticky-immersive",
      backgroundColor: "#00000000"
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/icon.png",
        backgroundColor: "#000",
      },
      package: androidPackage,
      versionCode,
      edgeToEdgeEnabled: true,
      permissions: [
        "android.permission.BLUETOOTH",
        "android.permission.BLUETOOTH_ADMIN",
        "android.permission.BLUETOOTH_CONNECT",
        "android.permission.BLUETOOTH_SCAN",
        "android.permission.NFC",
        "android.permission.ACCESS_FINE_LOCATION",
      ],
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
          bluetoothAlwaysPermission:
            "Allow $(PRODUCT_NAME) to connect to remote NFC readers over Bluetooth.",
        },
      ],
      [
        "react-native-nfc-manager",
        {
          nfcPermission:
            "Allow $(PRODUCT_NAME) to read and write NFC tags for game accessories and diagnostics.",
          includeNdefEntitlement: true,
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
