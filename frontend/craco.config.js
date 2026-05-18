// craco.config.js
const path = require('path');

/** react-scripts still uses deprecated webpack-dev-server middleware hooks */
function migrateDevServerMiddleware(devServerConfig) {
    const onBefore = devServerConfig.onBeforeSetupMiddleware;
    const onAfter = devServerConfig.onAfterSetupMiddleware;
    if (!onBefore && !onAfter) return devServerConfig;

    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
        if (onBefore) onBefore(devServer);
        if (onAfter) onAfter(devServer);
        return middlewares;
    };
    delete devServerConfig.onBeforeSetupMiddleware;
    delete devServerConfig.onAfterSetupMiddleware;
    return devServerConfig;
}

module.exports = {
    eslint: {
        configure: {
            extends: ['plugin:react-hooks/recommended'],
            rules: {
                'react-hooks/rules-of-hooks': 'error',
                'react-hooks/exhaustive-deps': 'warn',
            },
        },
    },
    webpack: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
        configure: (webpackConfig) => {
            webpackConfig.watchOptions = {
                ...webpackConfig.watchOptions,
                ignored: [
                    '**/node_modules/**',
                    '**/.git/**',
                    '**/build/**',
                    '**/dist/**',
                    '**/coverage/**',
                    '**/public/**',
                ],
            };
            return webpackConfig;
        },
    },
    devServer: (devServerConfig) => migrateDevServerMiddleware(devServerConfig),
};
