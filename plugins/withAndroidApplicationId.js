const {
	withAppBuildGradle,
	createRunOncePlugin,
} = require("expo/config-plugins");

/**
 * Keep android.package / namespace stable for Java source paths, but set a
 * distinct applicationId so MODE=development can install side-by-side.
 *
 * Must run after Expo's package gradle mod (list this plugin late in app.config).
 */
function withAndroidApplicationId(config, props = {}) {
	const applicationId = props.applicationId;
	if (!applicationId) {
		return config;
	}

	return withAppBuildGradle(config, (cfg) => {
		if (cfg.modResults.language !== "groovy") {
			return cfg;
		}

		cfg.modResults.contents = cfg.modResults.contents.replace(
			/applicationId\s+['"][^'"]+['"]/,
			`applicationId '${applicationId}'`,
		);
		return cfg;
	});
}

module.exports = createRunOncePlugin(
	withAndroidApplicationId,
	"with-android-application-id",
	"1.0.0",
);
