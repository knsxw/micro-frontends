const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;
const path = require("path");

module.exports = {
    entry: "./src/index.js",
    output: {
        publicPath: "auto",
        clean: true,
    },
    resolve: {
        extensions: [".js", ".jsx"],
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/preset-env", "@babel/preset-react"],
                    },
                },
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"],
            },
        ],
    },
    plugins: [
        new ModuleFederationPlugin({
            name: "shell",
            shared: {
                react: { singleton: true, eager: true, requiredVersion: "^18.3.1" },
                "react-dom": { singleton: true, eager: true, requiredVersion: "^18.3.1" },
            },
        }),
        new HtmlWebpackPlugin({
            template: "./public/index.html",
            title: "MicroStore — Micro-Frontend Demo",
        }),
    ],
    devServer: {
        port: 3000,
        hot: true,
        client: {
            overlay: false, // disable error overlay so ErrorBoundary handles it cleanly
        },
    },
};