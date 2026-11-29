const { withGradleProperties } = require("expo/config-plugins");

const JVMARGS =
	"-Xmx4096m -XX:MaxMetaspaceSize=1024m -XX:+HeapDumpOnOutOfMemoryError -Dfile.encoding=UTF-8";

/**
 * Local EAS Android release builds OOM in lintVitalAnalyzeRelease with the
 * default 2g/512m daemon. Bump heap/metaspace and skip release lint.
 */
const withAndroidGradleMemory = (config) =>
	withGradleProperties(config, (config) => {
		const props = config.modResults;

		const setProp = (key, value) => {
			const existing = props.find((item) => item.type === "property" && item.key === key);
			if (existing) {
				existing.value = value;
			} else {
				props.push({ type: "property", key, value });
			}
		};

		setProp("org.gradle.jvmargs", JVMARGS);
		setProp("android.lint.checkReleaseBuilds", "false");

		return config;
	});

module.exports = withAndroidGradleMemory;
