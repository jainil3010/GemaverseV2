const { InjectManifest } = require('workbox-webpack-plugin');

module.exports = {
    // Other webpack config
    plugins: [
        new InjectManifest({
            swSrc: 'public/service-worker.js', // Your custom service worker
            swDest: 'public/sw.js',    // Destination during build
        }),
    ],
};
