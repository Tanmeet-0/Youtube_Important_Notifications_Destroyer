const Path = require("path");

module.exports = {
    entry: {
        restructure_notifications: "./src/restructure_notifications.ts",
        options: "./src/options.ts",
    },
    output: { filename: "[name].js", path: Path.resolve(__dirname, "scripts") },
    module: {
        rules: [{ test: /\.ts$/, use: "ts-loader" }],
    },
    resolve: { extensions: [".ts"] },
    mode: "production",
    devtool: false,
    optimization:{
        minimize:false,
    },
};
