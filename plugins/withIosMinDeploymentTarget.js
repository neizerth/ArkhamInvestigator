const { withDangerousMod } = require("expo/config-plugins");
const fs = require("node:fs");
const path = require("node:path");

const DEPLOY_MARKER = "# force-min-ios-deployment-target";
const FMT_MARKER = "# force-fmt-consteval-off";
const TARGET = "15.5";

const DEPLOY_SNIPPET = `
    ${DEPLOY_MARKER}
    # Xcode 27 rejects pods with IPHONEOS_DEPLOYMENT_TARGET < 15.0
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |config|
        config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${TARGET}'
      end
    end
`;

const FMT_SNIPPET = `
    ${FMT_MARKER}
    # fmt 11.0.2 (RN 0.79) fails Apple Clang consteval checks on Xcode 26.4+/27
    fmt_base = File.join(__dir__, 'Pods/fmt/include/fmt/base.h')
    if File.exist?(fmt_base)
      text = File.read(fmt_base)
      patched = text
        .gsub(/^# define FMT_USE_CONSTEVAL 1$/, '# define FMT_USE_CONSTEVAL 0')
        .gsub(
          /#elif defined\\(__apple_build_version__\\) && __apple_build_version__ < 14000029L/,
          '#elif defined(__apple_build_version__)'
        )
      File.write(fmt_base, patched) if patched != text
    end
    installer.pods_project.targets.each do |target|
      next unless target.name == 'fmt'
      target.build_configurations.each do |config|
        config.build_settings['CLANG_CXX_LANGUAGE_STANDARD'] = 'gnu++17'
      end
    end
`;

function injectBeforeXcode14Comment(src, snippet) {
	const xcode14Comment = "    # This is necessary for Xcode 14";
	if (src.includes(xcode14Comment)) {
		return src.replace(xcode14Comment, `${snippet}\n${xcode14Comment}`);
	}
	return src.replace(
		/(post_install do \|installer\|[\s\S]*?)(\n  end\nend\s*)$/,
		`$1${snippet}$2`,
	);
}

/**
 * Xcode 27 local-build shims for Expo SDK 53 / RN 0.79:
 * - bump every pod deployment target to >= 15.0
 * - disable fmt 11 consteval (Apple Clang regression)
 */
function withIosMinDeploymentTarget(config) {
	return withDangerousMod(config, [
		"ios",
		async (cfg) => {
			const podfilePath = path.join(
				cfg.modRequest.platformProjectRoot,
				"Podfile",
			);
			let src = fs.readFileSync(podfilePath, "utf8");

			if (!src.includes(DEPLOY_MARKER)) {
				src = injectBeforeXcode14Comment(src, DEPLOY_SNIPPET);
			}
			if (!src.includes(FMT_MARKER)) {
				src = injectBeforeXcode14Comment(src, FMT_SNIPPET);
			}

			fs.writeFileSync(podfilePath, src);
			return cfg;
		},
	]);
}

module.exports = withIosMinDeploymentTarget;
