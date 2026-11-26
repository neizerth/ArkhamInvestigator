const {
	withMainApplication,
	createRunOncePlugin,
} = require("expo/config-plugins");

const PACKAGE_IMPORT =
	"import expo.modules.chaosodds.ChaosOddsJSIModulePackage";

/**
 * Registers ChaosOddsJSIModulePackage in MainApplication during prebuild.
 * Keeps the JSI install hook out of hand-edited native sources.
 */
function withChaosOddsMainApplication(config) {
	return withMainApplication(config, (cfg) => {
		let contents = cfg.modResults.contents;

		if (!contents.includes(PACKAGE_IMPORT)) {
			const lastImportIndex = contents.lastIndexOf("\nimport ");
			if (lastImportIndex !== -1) {
				const endOfLine = contents.indexOf("\n", lastImportIndex + 1);
				contents =
					contents.slice(0, endOfLine + 1) +
					`${PACKAGE_IMPORT}\n` +
					contents.slice(endOfLine + 1);
			}
		}

		if (!contents.includes("ChaosOddsJSIModulePackage()")) {
			const injectLine =
				"          // ChaosOdds JSI bindings must be installed before JS runs.\n          add(ChaosOddsJSIModulePackage())";

			if (
				contents.includes("// add(MyReactNativePackage())")
			) {
				contents = contents.replace(
					"// add(MyReactNativePackage())",
					injectLine.trimStart(),
				);
			} else if (
				/PackageList\(this\)\.packages\.apply\s*\{/.test(contents)
			) {
				contents = contents.replace(
					/(PackageList\(this\)\.packages\.apply\s*\{)/,
					`$1\n${injectLine}`,
				);
			} else if (contents.includes("PackageList(this).packages")) {
				contents = contents.replace(
					"PackageList(this).packages",
					"PackageList(this).packages.toMutableList()",
				);
				contents = contents.replace(
					/return packages/,
					"packages.add(ChaosOddsJSIModulePackage())\n            return packages",
				);
			}
		}

		cfg.modResults.contents = contents;
		return cfg;
	});
}

module.exports = createRunOncePlugin(
	withChaosOddsMainApplication,
	"with-chaos-odds-main-application",
	"1.0.0",
);
