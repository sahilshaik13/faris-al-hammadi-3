// craco.config.js
const path = require('path');

/** react-scripts still uses deprecated webpack-dev-server middleware hooks */
function migrateDevServerMiddleware(devServerConfig) {
    const onBefore = devServerConfig.onBeforeSetupMiddleware;
    const onAfter = devServerConfig.onAfterSetupMiddleware;
    if (!onBefore && !onAfter) return devServerConfig;

    const previousSetup = devServerConfig.setupMiddlewares;
    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
        if (onBefore) onBefore(devServer);
        const result = previousSetup ? previousSetup(middlewares, devServer) : middlewares;
        if (onAfter) onAfter(devServer);
        return result;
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
    devServer: (devServerConfig) => {
        const migrated = migrateDevServerMiddleware(devServerConfig);
        const previousSetup = migrated.setupMiddlewares;

        migrated.setupMiddlewares = (middlewares, devServer) => {
            const result = previousSetup ? previousSetup(middlewares, devServer) : middlewares;
            const lmsHandler = require('./api/lms-courses');

            devServer.app.get('/api/lms-courses', (req, res) => {
                void lmsHandler(req, res);
            });

            const thumbnailsHandler = require('./api/course-thumbnails-pool');
            devServer.app.get('/api/course-thumbnails-pool', (req, res) => {
                void thumbnailsHandler(req, res);
            });

            return result;
        };

        return migrated;
    },
};
