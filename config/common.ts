const MiniCssExtractPlugin = require("mini-css-extract-plugin");
export const MINI_CSS_LOADER = {
    loader: MiniCssExtractPlugin.loader,
    options: {
        import: true,
        url: true,
        minimize: true,
        sourceMap: true
    }
};

