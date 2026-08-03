const path = require('path');

module.exports = {
    mode: 'production',
    entry: './docs/canvas.js',
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'docs'),
        library: {
            type: 'window',
        },
    },
    resolve: {
        extensions: ['.js'],
    },
    devServer: {
        static: './docs',
        port: 8080,
    },
};
