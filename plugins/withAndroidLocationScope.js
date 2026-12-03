const {
	withAndroidManifest,
	createRunOncePlugin,
} = require("expo/config-plugins");

const FINE = "android.permission.ACCESS_FINE_LOCATION";
const COARSE = "android.permission.ACCESS_COARSE_LOCATION";
const SCAN = "android.permission.BLUETOOTH_SCAN";

/**
 * BLE scan on Android 11 and below still needs precise location when the app
 * targets a modern SDK. Android 12+ uses BLUETOOTH_SCAN with neverForLocation.
 * Zeroconf does not read coordinates, so coarse location is removed entirely.
 *
 * react-native-ble-plx merges unrestricted location permissions from its own
 * manifest. tools:node replace/remove keeps those from winning the merge.
 */
function strip(manifest, key, name) {
	const items = manifest.manifest[key];
	if (!Array.isArray(items)) {
		return;
	}
	const next = items.filter((item) => item.$?.["android:name"] !== name);
	if (next.length === 0) {
		delete manifest.manifest[key];
		return;
	}
	manifest.manifest[key] = next;
}

function upsert(manifest, key, attrs) {
	if (!Array.isArray(manifest.manifest[key])) {
		manifest.manifest[key] = [];
	}
	const items = manifest.manifest[key];
	const existing = items.find(
		(item) => item.$?.["android:name"] === attrs["android:name"],
	);
	if (existing) {
		existing.$ = { ...existing.$, ...attrs };
		return;
	}
	items.push({ $: attrs });
}

function withAndroidLocationScope(config) {
	return withAndroidManifest(config, (cfg) => {
		const manifest = cfg.modResults;
		manifest.manifest.$ = {
			...manifest.manifest.$,
			"xmlns:tools": "http://schemas.android.com/tools",
		};

		strip(manifest, "uses-permission", COARSE);
		strip(manifest, "uses-permission-sdk-23", COARSE);
		strip(manifest, "uses-permission-sdk-23", FINE);

		upsert(manifest, "uses-permission", {
			"android:name": COARSE,
			"tools:node": "remove",
		});
		upsert(manifest, "uses-permission", {
			"android:name": FINE,
			"android:maxSdkVersion": "30",
			"tools:node": "replace",
		});
		upsert(manifest, "uses-permission", {
			"android:name": SCAN,
			"android:usesPermissionFlags": "neverForLocation",
			"tools:targetApi": "31",
		});

		return cfg;
	});
}

module.exports = createRunOncePlugin(
	withAndroidLocationScope,
	"with-android-location-scope",
	"1.0.0",
);
