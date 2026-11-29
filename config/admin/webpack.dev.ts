export {};
const common = require("../webpack.common");
const merge = require("webpack-merge");
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const compression = require('compression');
const HtmlWebpackPlugin = require("html-webpack-plugin");
module.exports = merge(common, {
    mode: "development",
    watch: false,
    entry: {
        admin: "./src/admin.ts",
    },
    devServer: {
        port: 9001,
        compress: true,
        historyApiFallback: true,
        liveReload: false
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/admin.html"
        })
    ]
});
