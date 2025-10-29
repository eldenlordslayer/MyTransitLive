// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  resolver: {
    ...defaultConfig.resolver,
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
    sourceExts: [...defaultConfig.resolver.sourceExts, 'cjs', 'mjs'],
    extraNodeModules: new Proxy(
      {},
      {
        get: (target, name) => {
          if (typeof name === 'string') {
            return path.join(__dirname, `node_modules/${name}`);
          }
        },
      }
    ),
  },
};

module.exports = {
  ...defaultConfig,
  ...config,
  resolver: {
    ...defaultConfig.resolver,
    ...config.resolver,
  },
};
