export {};
const path = require("path");
const common = require("../webpack.common");
const merge = require("webpack-merge");
const BrotliPlugin = require("brotli-webpack-plugin");
const TerserPlugin = require("terser-webpack-plugin");
const UglifyJsPlugin = require("uglifyjs-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { BaseHrefWebpackPlugin } = require("base-href-webpack-plugin");
module.exports = merge(common, {
    mode: "production",
    entry: {
        front: "./src/front.ts",
    },
    output: {
        path: path.resolve(__dirname, "../../src/dist/front"),
        publicPath: "/laddergame/",
    },
    devtool: "",
    plugins: [
        // new BrotliPlugin({
        //     asset: '[path].br[query]',
        //     test: /\.(js|css|html|svg)$/,
        //     threshold: 10240,
        //     minRatio: 0.8
        // }),
        new HtmlWebpackPlugin({
            template: "./src/front.html",
        }),
        new BaseHrefWebpackPlugin({
            baseHref: "/laddergame/",
        }),
    ],
    optimization: {
        minimizer: [
            // new TerserPlugin(),
            new UglifyJsPlugin(),
        ],
    },
});
