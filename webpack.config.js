const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = (env, argv) => {
    const devMode = argv.mode === 'development';

    return {
        entry: {
            taskpane: './src/taskpane/taskpane.tsx',
            commands: './src/commands/commands.ts'
        },
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: '[name].bundle.js',
            clean: true
        },
        resolve: {
            extensions: ['.ts', '.tsx', '.js', '.jsx']
        },
        module: {
            rules: [
                {
                    test: /\.tsx?$/,
                    use: 'ts-loader',
                    exclude: /node_modules/
                },
                {
                    test: /\.css$/,
                    use: ['style-loader', 'css-loader']
                },
                {
                    test: /\.(png|jpg|jpeg|gif|svg)$/,
                    type: 'asset/resource'
                }
            ]
        },
        plugins: [
            new HtmlWebpackPlugin({
                template: './src/taskpane/taskpane.html',
                filename: 'taskpane.html',
                chunks: ['taskpane']
            }),
            new HtmlWebpackPlugin({
                template: './src/commands/commands.html',
                filename: 'commands.html',
                chunks: ['commands']
            }),
            new CopyWebpackPlugin({
                patterns: [
                    {
                        from: 'manifest*.xml',
                        to: '[name][ext]'
                    },
                    {
                        from: 'assets',
                        to: 'assets',
                        noErrorOnMissing: true
                    }
                ]
            })
        ],
        devtool: devMode ? 'source-map' : false,
        devServer: {
            static: {
                directory: path.join(__dirname, 'dist')
            },
            server: 'https',
            port: 3000,
            hot: true,
            headers: {
                'Access-Control-Allow-Origin': '*'
            }
        }
    };
};
