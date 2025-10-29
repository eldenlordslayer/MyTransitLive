const createExpoWebpackConfigAsync = require('@expo/webpack-config');
const path = require('path');
const fs = require('fs');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(
    {
      ...env,
      babel: {
        dangerouslyAddModulePathsToTranspile: ['@react-navigation'],
      },
    },
    argv
  );

  // Add fallbacks for React Native internal modules and Node.js modules
  config.resolve.fallback = {
    ...config.resolve.fallback,
    'react-native': require.resolve('react-native-web'),
    'crypto': require.resolve('crypto-browserify'),
    'stream': require.resolve('stream-browserify'),
    'buffer': require.resolve('buffer/'),
  };

  // Add aliases to resolve React Native internals to react-native-web equivalents
  config.resolve.alias = {
    ...config.resolve.alias,
    'react-native': 'react-native-web',
    'react-native/Libraries/Utilities/Platform': 'react-native-web/dist/exports/Platform',
    'react-native/Libraries/ReactPrivate/ReactNativePrivateInterface': 'react-native-web',
    'react-native/Libraries/Utilities/codegenNativeCommands': 'react-native-web',
    'react-native-maps': 'react-native-web-maps',
  };

  // Make asset loading more lenient
  config.module.rules = config.module.rules.map(rule => {
    if (rule.test && rule.test.toString().includes('png|jpg|jpeg|gif')) {
      return {
        ...rule,
        type: 'asset/resource',
        generator: {
          filename: 'static/media/[name].[hash][ext]'
        }
      };
    }
    return rule;
  });

  return config;
};
