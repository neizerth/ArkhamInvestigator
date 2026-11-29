const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

// Native-only packages that throw on web import; resolve to stubs for platform === "web".
const webStubs = {
  "react-native-nfc-manager": path.resolve(__dirname, "stubs/react-native-nfc-manager.web.js")
};

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  const { transformer, resolver } = config;

  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve("react-native-svg-transformer/expo")
  };
  config.resolver = {
    ...resolver,
    assetExts: [...resolver.assetExts.filter((ext) => ext !== "svg"), "woff2", "woff"],
    sourceExts: [...resolver.sourceExts, "svg"],
    resolveRequest: (context, moduleName, platform) => {
      if (platform === "web" && webStubs[moduleName]) {
        return { type: "sourceFile", filePath: webStubs[moduleName] };
      }
      return (resolver.resolveRequest ?? context.resolveRequest)(context, moduleName, platform);
    }
  };

  return config;
})();
