// metro.config.js
// Fixes the known Expo SDK 53+ / Firebase JS SDK issue:
// "Component auth has not been registered yet"
// This happens because Metro's newer package.json "exports" resolution
// picks the wrong Firebase Auth build. Disabling it forces Metro back to
// the classic resolution that Firebase's React Native build expects.
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.unstable_enablePackageExports = false;
config.resolver.sourceExts.push("cjs");

module.exports = config;
