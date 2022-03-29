export {};
const common = require("../webpack.common");
const merge = require("webpack-merge");
const BundleAnalyzerPlugin =
    require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
const compression = require("compression");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { BaseHrefWebpackPlugin } = require("base-href-webpack-plugin");
module.exports = merge(common, {
    mode: "development",
    watch: false,
    entry: {
        front: "./src/front.ts",
    },
    devServer: {
        port: 9000,
        compress: true,
        historyApiFallback: true,
        liveReload: false,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/front.html",
        }),
        new BaseHrefWebpackPlugin({
            baseHref: "/",
        }),
    ],
});
