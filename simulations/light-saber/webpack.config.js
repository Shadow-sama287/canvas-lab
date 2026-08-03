const path = require('path');

module.exports = {
    mode: 'development',
    entry: './src/canvas.js',
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
    },
    experiments: {
        outputModule: true,
    },
    devServer: {
        static: './src',
        port: 8080,
    },
};
